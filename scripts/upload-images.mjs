// Uploads the site's images to Cloudinary and records them in src/content/cloudinary.json, after which
// the site serves them from Cloudinary (sized and converted for each screen) instead of from this server.
//
//   npm run images            uploads images that are not on Cloudinary yet
//   npm run images -- --all   uploads every image again, e.g. after replacing a file
//
// Needs CLOUDINARY_URL in .env.local: copy "API environment variable" from the Cloudinary dashboard
// (cloudinary://<api key>:<api secret>@<cloud name>). It stays on this computer.
//
// Uploaded: every file under public/images (committee photos, logos, the campus photograph) and the
// photographs the pages load from other websites (REMOTE below). Each goes to iconica/<its path>, e.g.
// public/images/committee/jane.jpg → iconica/committee/jane. Files stay in public/images as a fallback.

import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { basename, extname, join, relative, sep } from "node:path";

const ROOT = join("public", "images");
const MANIFEST = join("src", "content", "cloudinary.json");
const SETTINGS = join("src", "content", "sheet", "settings.json");

// Photographs used on the pages but kept on other websites, by the address the page uses.
const REMOTE = {
  "https://upload.wikimedia.org/wikipedia/commons/d/d5/Glasshouse_and_fountain_at_lalbagh.jpg": "iconica/venue/lalbagh",
  "https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&q=80&w=900": "iconica/venue/bengaluru-palace",
  "https://upload.wikimedia.org/wikipedia/commons/e/e4/Vidhana_Soudha%2C_front_%2801%29.jpg": "iconica/venue/vidhana-soudha",
};

if (existsSync(".env.local")) {
  for (const line of (await readFile(".env.local", "utf8")).split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}
const account = (process.env.CLOUDINARY_URL ?? "").match(/^cloudinary:\/\/(\d+):([^@]+)@([\w-]+)/);
if (!account) {
  console.error("images: add CLOUDINARY_URL=cloudinary://<api key>:<api secret>@<cloud name> to .env.local first.");
  process.exit(1);
}
const [, key, secret, cloud] = account;
const sheetCloud = JSON.parse(await readFile(SETTINGS, "utf8"))["media.cloudinaryCloud"];
if (sheetCloud && sheetCloud !== cloud) {
  console.error(`images: CLOUDINARY_URL is for "${cloud}" but the sheet's Settings › media.cloudinaryCloud is "${sheetCloud}".`);
  process.exit(1);
}

const all = process.argv.includes("--all");
const manifest = existsSync(MANIFEST) ? JSON.parse(await readFile(MANIFEST, "utf8")) : {};

async function* files(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* files(path);
    else if (/\.(png|jpe?g|svg|webp|gif|avif)$/i.test(entry.name)) yield path;
  }
}

/** A signed upload, overwriting any image already at that public id. */
async function upload(file, publicId) {
  const timestamp = Math.floor(Date.now() / 1000);
  const signed = { overwrite: "true", public_id: publicId, timestamp: String(timestamp) };
  const signature = createHash("sha1")
    .update(Object.keys(signed).sort().map((k) => `${k}=${signed[k]}`).join("&") + secret)
    .digest("hex");
  const form = new FormData();
  form.append("file", file);
  for (const [k, v] of Object.entries(signed)) form.append(k, v);
  form.append("api_key", key);
  form.append("signature", signature);
  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`, { method: "POST", body: form });
  const body = await res.json();
  if (!res.ok) throw new Error(body.error?.message ?? `HTTP ${res.status}`);
  return body.public_id;
}

const jobs = [];
for await (const path of files(ROOT)) {
  const name = relative(ROOT, path).split(sep).join("/"); // e.g. committee/jane.jpg
  jobs.push({ name, publicId: `iconica/${name.slice(0, -extname(name).length)}`, file: async () => new Blob([await readFile(path)]), label: name });
}
for (const [url, publicId] of Object.entries(REMOTE)) jobs.push({ name: url, publicId, file: async () => url, label: basename(publicId) });

let done = 0;
let failed = 0;
for (const job of jobs) {
  if (!all && manifest[job.name]) continue;
  try {
    manifest[job.name] = await upload(await job.file(), job.publicId);
    done++;
    console.log(`  uploaded ${job.label}`);
  } catch (e) {
    failed++;
    console.error(`  failed   ${job.label}: ${e.message}`);
  }
}

const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
await writeFile(MANIFEST, JSON.stringify(sorted, null, 2) + "\n");
console.log(`images: ${done} uploaded, ${failed} failed, ${Object.keys(sorted).length} on Cloudinary in all. Saved ${MANIFEST}.`);
if (failed) process.exit(1);
