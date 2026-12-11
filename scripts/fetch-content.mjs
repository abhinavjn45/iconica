// Pulls the site's changeable content from the ICONICA Google Sheet and saves it as JSON in
// src/content/sheet/, one file per tab. Pages read those files when the site is built.
//
//   npm run content
//
// The sheet is named by CONTENT_SHEET (its link or id), kept in .env.local and out of the repository.
// CONTENT_SHEET may also be the path of a local .xlsx file made from the same template.
// If CONTENT_SHEET is not set or the sheet cannot be reached, the JSON already in the repository is
// kept and the build carries on with it; a sheet that has lost a tab or a column stops the build.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join } from "node:path";
import read from "read-excel-file/node";

const OUT = join("src", "content", "sheet");
const HEAD_ROW = 4; // tabs have a title, a note and a blank row above the column headings

// Load .env.local the way Next.js does, for runs outside `next`.
if (existsSync(".env.local")) {
  for (const line of (await readFile(".env.local", "utf8")).split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}

const source = process.env.CONTENT_SHEET?.trim();
if (!source) {
  console.log("content: CONTENT_SHEET is not set; using the content already in src/content/sheet.");
  process.exit(0);
}

async function load() {
  if (/\.xlsx$/i.test(source)) return readFile(source);
  const id = source.match(/\/d\/([\w-]+)/)?.[1] ?? source;
  const res = await fetch(`https://docs.google.com/spreadsheets/d/${id}/export?format=xlsx`, { redirect: "follow" });
  const type = res.headers.get("content-type") ?? "";
  if (!res.ok || !type.includes("spreadsheetml")) {
    throw new Error(`the sheet answered ${res.status} ${type}. Is it shared as "Anyone with the link can view"?`);
  }
  return Buffer.from(await res.arrayBuffer());
}

let file;
try {
  file = await load();
} catch (e) {
  console.warn(`content: could not read the sheet (${e.cause?.code ?? e.message}); using the content already in src/content/sheet.`);
  process.exit(0);
}

const tabs = Object.fromEntries((await read(file)).map((s) => [s.sheet, s.data]));

const text = (v) => (v === null || v === undefined ? "" : v instanceof Date ? v.toISOString() : String(v).trim());
const day = (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : text(v));
// The opening time is typed as India time; the sheet stores it without a zone.
const moment = (v) => (v instanceof Date ? v.toISOString().slice(0, 16) + ":00+05:30" : text(v));
const num = (v) => (v === null || v === undefined || v === "" ? null : Number(v));
const yes = (v) => text(v).toLowerCase() !== "no";

/** The rows of a tab as objects, keyed by the given names for its column headings. Hidden and empty rows are left out. */
function table(tab, columns, { needs } = {}) {
  const data = tabs[tab];
  if (!data) throw new Error(`the sheet has no "${tab}" tab`);
  const head = (data[HEAD_ROW - 1] ?? []).map(text);
  const index = {};
  for (const [heading, key] of Object.entries(columns)) {
    const i = head.indexOf(heading);
    if (i < 0) throw new Error(`the "${tab}" tab has no "${heading}" column`);
    index[key] = i;
  }
  const show = head.indexOf("Show");
  return data
    .slice(HEAD_ROW)
    .filter((row) => (show < 0 || yes(row[show])) && text(row[index[needs ?? Object.values(columns)[0]]]))
    .map((row) => Object.fromEntries(Object.entries(index).map(([k, i]) => [k, row[i] ?? null])));
}

const settingsRows = table("Settings", { Key: "key", Value: "value" });
const settings = Object.fromEntries(
  settingsRows.map(({ key, value }) => [
    text(key),
    key === "conference.start" ? moment(value) : key === "conference.end" ? day(value) : text(value),
  ]),
);

const files = {
  settings,
  dates: table("Important Dates", {
    Key: "key", Event: "event", "Short label": "short", Date: "date", "End date": "end", "Shown as": "shown", Note: "note", "In updates bar": "bar",
  }).map((r) => ({ ...r, date: day(r.date), end: day(r.end), shown: text(r.shown), note: text(r.note), bar: text(r.bar) === "Yes" })),
  fees: table("Fees", {
    Category: "category", "Indian delegates (INR)": "inr", "International delegates (USD)": "usd", "Early-bird INR": "earlyInr",
    "Early-bird USD": "earlyUsd", "Early-bird until": "earlyUntil", Includes: "includes",
  }).map((r) => ({ ...r, category: text(r.category), inr: num(r.inr), usd: num(r.usd), earlyInr: num(r.earlyInr), earlyUsd: num(r.earlyUsd), earlyUntil: day(r.earlyUntil), includes: text(r.includes) })),
  updates: table("Updates Bar", { "Bold part": "lead", "Rest of the notice": "text", "Link (optional)": "link" }, { needs: "text" }).map((r) => ({
    lead: text(r.lead), text: text(r.text), link: text(r.link),
  })),
  contacts: table("Contacts", { Name: "name", Phone: "phone", "Role (optional)": "role", "Email (optional)": "email" }).map((r) => ({
    name: text(r.name), phone: text(r.phone), tel: text(r.phone).replace(/[^\d+]/g, ""), role: text(r.role), email: text(r.email),
  })),
  tracks: table("Tracks", { Track: "name", "Topics (optional, separate with ;)": "topics" }).map((r) => ({
    name: text(r.name), topics: text(r.topics).split(";").map((t) => t.trim()).filter(Boolean),
  })),
  committee: table("Committee", { Committee: "committee", "Role / Country": "role", Name: "name", Organisation: "org", Photo: "photo" }, { needs: "name" }).map((r) => ({
    committee: text(r.committee), role: text(r.role), name: text(r.name), org: text(r.org), photo: text(r.photo),
  })),
  partners: table("Partners", { Type: "type", Name: "name", Logo: "logo", Website: "url" }, { needs: "name" }).map((r) => ({
    type: text(r.type), name: text(r.name), logo: text(r.logo), url: text(r.url),
  })),
  speakers: table("Speakers", {
    Kind: "kind", Name: "name", Designation: "designation", Organisation: "org", "Talk title": "talk", Photo: "photo", "Profile link": "url",
  }, { needs: "name" }).map((r) => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, text(v)]))),
  gallery: table("Gallery", { Edition: "edition", "Public id": "id", Caption: "caption", Width: "w", Height: "h", "Featured on home page": "featured" }, { needs: "id" }).map((r) => ({
    edition: text(r.edition), id: text(r.id), caption: text(r.caption), w: num(r.w) ?? 3, h: num(r.h) ?? 2, featured: text(r.featured) === "Yes",
  })),
};

for (const key of ["conference.short", "conference.start", "conference.end", "contact.email"]) {
  if (!settings[key]) throw new Error(`Settings has no value for "${key}"`);
}

await mkdir(OUT, { recursive: true });
for (const [name, value] of Object.entries(files)) {
  await writeFile(join(OUT, `${name}.json`), JSON.stringify(value, null, 2) + "\n");
}
console.log(`content: saved ${Object.keys(files).length} tabs from the sheet to ${OUT}.`);
