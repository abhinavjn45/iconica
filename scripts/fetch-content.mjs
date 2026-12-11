// Saves the ICONICA Google Sheet into src/content/sheet/, one JSON file per tab. Pages are built from
// these files, and the browser starts from them before it reads the sheet live (see src/lib/sheet.mjs).
//
//   npm run content
//
// The sheet is named by CONTENT_SHEET (its link or id) in .env.local. If it is not set or the sheet
// cannot be reached, the files already saved are kept and the build carries on with them; a sheet that
// has lost a tab or a column stops with an error instead.

import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { readSheet, sheetId } from "../src/lib/sheet.mjs";

const OUT = join("src", "content", "sheet");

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

let content;
try {
  content = await readSheet(source, { signal: AbortSignal.timeout(20000) });
} catch (e) {
  if (/ column | tab | Settings has no /.test(e.message)) throw e; // the sheet itself is wrong: stop
  console.warn(`content: could not read the sheet (${e.cause?.code ?? e.message}); using the content already in src/content/sheet.`);
  process.exit(0);
}

await mkdir(OUT, { recursive: true });
for (const [name, value] of Object.entries(content)) {
  await writeFile(join(OUT, `${name}.json`), JSON.stringify(value, null, 2) + "\n");
}
// The browser reads the same sheet live, so it needs its id. It is public on the site either way.
await writeFile(join(OUT, "source.json"), JSON.stringify({ sheet: sheetId(source) }, null, 2) + "\n");
console.log(`content: saved ${Object.keys(content).length} tabs from the sheet to ${OUT}.`);
