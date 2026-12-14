// npm run fills: every {{…}} field still waiting for Tavron's value, page by page, for their data
// sheet. Replace a field with the value in the page file; a production build stops while any is left.
import fs from "node:fs";

for (const f of fs.readdirSync("app", { recursive: true }).filter((f) => f.endsWith("page.tsx"))) {
  const labels = new Set([...fs.readFileSync(`app/${f}`, "utf8").matchAll(/\{\{([A-Z][^{}"]*)\}\}/g)].map((m) => m[1]));
  if (labels.size) console.log(`\n${f.replace(/[\\/]?page\.tsx$/, "") || "home"}.html\n  ${[...labels].join("\n  ")}`);
}
