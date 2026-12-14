// Runs before every build (npm "prebuild"): copies the photos added in the admin, which are kept in
// Firebase Storage, into public/news-photos/, so the built site serves them like its other files.
// Only photos of published news are copied. A photo already here is skipped: a stored photo is
// never replaced, since the admin gives each upload a new name.
import fs from "node:fs";
import { BUCKET, read } from "../lib/firestore.ts";

const dir = new URL("../public/news-photos/", import.meta.url);
fs.mkdirSync(dir, { recursive: true });
for (const { image } of await read("news", "published")) {
  const name = image?.src.match(/^news-photos\/([^/]+)$/)?.[1];
  if (!name || fs.existsSync(new URL(name, dir))) continue;
  const reply = await fetch(`https://firebasestorage.googleapis.com/v0/b/${BUCKET}/o/${encodeURIComponent(name)}?alt=media`);
  if (!reply.ok) throw new Error(`Storage answered ${reply.status} for news-photos/${name}`);
  fs.writeFileSync(new URL(name, dir), Buffer.from(await reply.arrayBuffer()));
  console.log(`copied news-photos/${name}`);
}
