// npm run test:rules: asks Google to evaluate firestore.rules (the file here, not the deployed
// copy) for visitors, signed-in strangers, staff and the owner. Run it before deploying a change
// to the rules. Nothing is read from or written to the real database.
import fs from "node:fs";
import { google, PROJECT } from "./google.mjs";

const doc = (path) => `/databases/(default)/documents/${path}`;
const who = (email, verified = true) => ({ uid: email, token: { email, email_verified: verified } });
const OWNER = who("sales@tavron.net");
const STAFF = who("editor@tavron.net");
const STRANGER = who("someone@gmail.com");
const LEAD = { name: "A visitor", contact: "98400 12345", document: "downloads/a.pdf", title: "A brochure", page: "downloads.html", at: 1765620000000 };

// [expected, what it shows, who, method, path, { onStaffList, existing document, document being written }]
const cases = [
  ["ALLOW", "a visitor reads a published item", null, "get", "news/a", { old: { published: true } }],
  ["DENY", "a visitor reads a draft", null, "get", "news/a", { old: { published: false } }],
  ["DENY", "a visitor writes news", null, "create", "news/a", { new: { published: true } }],
  ["DENY", "a visitor deletes news", null, "delete", "news/a", { old: { published: true } }],
  ["ALLOW", "a visitor reads a video", null, "get", "videos/a", { old: {} }],
  ["DENY", "a visitor writes a video", null, "create", "videos/a", { new: {} }],
  ["DENY", "a visitor reads the staff list", null, "get", "staff/editor@tavron.net", { old: {} }],
  ["DENY", "a visitor adds themselves to the staff", null, "create", "staff/x@y.z", { new: {} }],

  ["DENY", "a signed-in stranger reads a draft", STRANGER, "get", "news/a", { old: { published: false } }],
  ["DENY", "a signed-in stranger writes news", STRANGER, "create", "news/a", { new: { published: true } }],
  ["DENY", "a signed-in stranger adds themselves to the staff", STRANGER, "create", "staff/someone@gmail.com", { new: {} }],

  ["ALLOW", "staff read a draft", STAFF, "get", "news/a", { listed: true, old: { published: false } }],
  ["ALLOW", "staff save a draft", STAFF, "create", "news/a", { listed: true, new: { published: false } }],
  ["ALLOW", "staff publish", STAFF, "update", "news/a", { listed: true, old: { published: false }, new: { published: true } }],
  ["DENY", "staff save an item with no published flag", STAFF, "create", "news/a", { listed: true, new: { title: "x" } }],
  ["ALLOW", "staff delete news", STAFF, "delete", "news/a", { listed: true, old: { published: true } }],
  ["ALLOW", "staff add a video", STAFF, "create", "videos/a", { listed: true, new: {} }],
  ["ALLOW", "staff read the staff list", STAFF, "get", "staff/editor@tavron.net", { listed: true, old: {} }],
  ["DENY", "staff add more staff", STAFF, "create", "staff/friend@gmail.com", { listed: true, new: {} }],
  ["DENY", "staff remove staff", STAFF, "delete", "staff/editor@tavron.net", { listed: true, old: {} }],
  ["DENY", "a listed address that Google hasn't verified", who("editor@tavron.net", false), "create", "news/a", { listed: true, new: { published: true } }],

  ["ALLOW", "the owner publishes, without being on the list", OWNER, "create", "news/a", { new: { published: true } }],
  ["ALLOW", "the owner adds staff", OWNER, "create", "staff/editor@tavron.net", { new: {} }],
  ["ALLOW", "the owner removes staff", OWNER, "delete", "staff/editor@tavron.net", { old: {} }],
  ["DENY", "the owner's address, unverified", who("sales@tavron.net", false), "create", "staff/x@y.z", { new: {} }],

  ["ALLOW", "a visitor leaves their details for a download", null, "create", "leads/a", { new: LEAD }],
  ["ALLOW", "a visitor leaves an email instead of a mobile number", null, "create", "leads/a", { new: { ...LEAD, contact: "ravi@example.com" } }],
  ["DENY", "a visitor leaves no name", null, "create", "leads/a", { new: { ...LEAD, name: "" } }],
  ["DENY", "a visitor's name is over 100 characters", null, "create", "leads/a", { new: { ...LEAD, name: "x".repeat(101) } }],
  ["DENY", "a visitor's contact is neither a mobile number nor an email", null, "create", "leads/a", { new: { ...LEAD, contact: "call me" } }],
  ["DENY", "a record points at a script instead of a PDF", null, "create", "leads/a", { new: { ...LEAD, document: "javascript:alert(1)" } }],
  ["DENY", "a record points at a PDF on another site", null, "create", "leads/a", { new: { ...LEAD, document: "//evil.example/a.pdf" } }],
  ["DENY", "a record with a made-up date", null, "create", "leads/a", { new: { ...LEAD, at: 0 } }],
  ["DENY", "a visitor adds a field of their own", null, "create", "leads/a", { new: { ...LEAD, extra: "x" } }],
  ["DENY", "a visitor reads the enquiries", null, "get", "leads/a", { old: LEAD }],
  ["DENY", "a visitor changes an enquiry", null, "update", "leads/a", { old: LEAD, new: { ...LEAD, name: "B" } }],
  ["DENY", "a visitor deletes an enquiry", null, "delete", "leads/a", { old: LEAD }],
  ["DENY", "a signed-in stranger reads the enquiries", STRANGER, "get", "leads/a", { old: LEAD }],
  ["ALLOW", "staff read the enquiries", STAFF, "get", "leads/a", { listed: true, old: LEAD }],
  ["ALLOW", "staff remove an enquiry", STAFF, "delete", "leads/a", { listed: true, old: LEAD }],
  ["DENY", "staff change an enquiry", STAFF, "update", "leads/a", { listed: true, old: LEAD, new: { ...LEAD, name: "B" } }],
];

const { testResults } = await google("firebaserules", "POST", `/projects/${PROJECT}:test`, {
  source: { files: [{ name: "firestore.rules", content: fs.readFileSync(new URL("../firestore.rules", import.meta.url), "utf8") }] },
  testSuite: {
    testCases: cases.map(([expectation, , auth, method, path, { listed = false, old, new: written }]) => ({
      expectation,
      request: { ...(auth && { auth }), method, path: doc(path), ...(written && { resource: { data: written } }) },
      ...(old && { resource: { data: old } }),
      // the "is this address on the staff list?" lookup
      functionMocks: [{ function: "exists", args: [{ anyValue: {} }], result: { value: listed } }],
    })),
  },
});

let failed = 0;
testResults.forEach((r, i) => {
  const ok = r.state === "SUCCESS";
  if (!ok) failed++;
  console.log(`${ok ? "ok  " : "FAIL"} ${cases[i][0].padEnd(5)} ${cases[i][1]}${ok ? "" : "  " + JSON.stringify(r.debugMessages ?? r)}`);
});
if (failed || testResults.length !== cases.length) {
  console.error(`\n${failed} of ${cases.length} rule checks failed`);
  process.exit(1);
}
console.log(`\nfirestore.rules: all ${cases.length} checks pass`);
