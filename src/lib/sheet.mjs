// Reads the ICONICA Google Sheet and turns its tabs into the site's content.
//
// Used in two places: scripts/fetch-content.mjs saves the result into src/content/sheet/ when the site is
// built, and the browser (components/LiveContent.tsx) reads the sheet again while a page is open, so an
// edit in the sheet shows up without a new deploy. Plain JavaScript so that Node can run it as it is.
//
// Each tab is read through Google's visualisation endpoint, which answers browsers from any site. The
// sheet must be shared as "Anyone with the link can view". Tabs have a title, a note and a blank row
// above their column headings, so each is read from row 4.

/** @typedef {{ v: unknown, f?: string } | null} Cell */

const MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
const pad = (n) => String(n).padStart(2, "0");

/** A cell as text. Dates come as "Date(2027,4,31)" and are turned into 2027-05-31. */
function text(cell) {
  if (!cell || cell.v === null || cell.v === undefined) return "";
  const v = cell.v;
  if (typeof v === "string") {
    const d = v.match(/^Date\((\d+),(\d+),(\d+)(?:,(\d+),(\d+)(?:,(\d+))?)?\)$/);
    if (d) {
      const day = `${d[1]}-${pad(+d[2] + 1)}-${pad(d[3])}`;
      return d[4] === undefined ? day : `${day}T${pad(d[4])}:${pad(d[5])}`;
    }
    return v.trim();
  }
  if (typeof v === "number") return cell.f && !/^[\d.,\s]+$/.test(cell.f) ? cell.f : String(v);
  if (typeof v === "boolean") return v ? "Yes" : "No";
  return String(v).trim();
}

/**
 * A date (and time, when there is one) typed in a cell, as 2027-05-31 or 2027-05-31T09:00.
 * Accepts what the sheet shows, e.g. "31 May 2027", "25 November 2027, 09:00", "31/05/2027" or "2027-05-31".
 */
function isoDate(value) {
  const s = value.trim();
  if (!s) return "";
  let m = s.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{1,2}):(\d{2}))?/);
  if (m) return m[4] ? `${m[1]}-${m[2]}-${m[3]}T${pad(m[4])}:${m[5]}` : `${m[1]}-${m[2]}-${m[3]}`;
  const time = s.match(/(\d{1,2}):(\d{2})\s*(am|pm)?/i);
  const hm = time ? `T${pad((+time[1] % 12) + (/pm/i.test(time[3] ?? "") ? 12 : time[3] ? 0 : +time[1] >= 12 ? 12 : 0))}:${time[2]}` : "";
  m = s.match(/^(\d{1,2})\s+([a-z]+)\.?,?\s+(\d{4})/i);
  if (m) {
    const month = MONTHS.findIndex((x) => x.startsWith(m[2].toLowerCase().slice(0, 3)));
    if (month >= 0) return `${m[3]}-${pad(month + 1)}-${pad(m[1])}${hm}`;
  }
  m = s.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})/);
  if (m) return `${m[3]}-${pad(m[2])}-${pad(m[1])}${hm}`;
  return s;
}

/** A number typed in a cell, with any currency sign or separators removed; null when empty. */
function num(cell) {
  if (cell && typeof cell.v === "number") return cell.v;
  const s = text(cell).replace(/[^\d.-]/g, "");
  return s ? Number(s) : null;
}

const yes = (cell) => text(cell).toLowerCase() !== "no";

/**
 * Every tab the site reads: the last column to read, and how to turn a row into content.
 * `row(heading)` gives the cell under a column heading; a missing heading stops the read.
 */
export const TABS = {
  settings: { tab: "Settings", last: "C", need: "Key" },
  dates: {
    tab: "Important Dates", last: "I", need: "Key",
    map: (c) => ({
      key: text(c("Key")), event: text(c("Event")), short: text(c("Short label")), date: isoDate(text(c("Date"))),
      end: isoDate(text(c("End date"))), shown: text(c("Shown as")), note: text(c("Note")), bar: text(c("In updates bar")) === "Yes",
    }),
  },
  fees: {
    tab: "Fees", last: "H", need: "Category",
    map: (c) => ({
      category: text(c("Category")), inr: num(c("Indian delegates (INR)")), usd: num(c("International delegates (USD)")),
      earlyInr: num(c("Early-bird INR")), earlyUsd: num(c("Early-bird USD")), earlyUntil: isoDate(text(c("Early-bird until"))), includes: text(c("Includes")),
    }),
  },
  updates: {
    tab: "Updates Bar", last: "D", need: "Rest of the notice",
    map: (c) => ({ lead: text(c("Bold part")), text: text(c("Rest of the notice")), link: text(c("Link (optional)")) }),
  },
  contacts: {
    tab: "Contacts", last: "F", need: "Name",
    map: (c) => ({
      name: text(c("Name")), phone: text(c("Phone")), tel: text(c("Phone")).replace(/[^\d+]/g, ""), role: text(c("Role (optional)")), email: text(c("Email (optional)")),
    }),
  },
  tracks: {
    tab: "Tracks", last: "D", need: "Track",
    map: (c) => ({ name: text(c("Track")), topics: text(c("Topics (optional, separate with ;)")).split(/;|\n/).map((t) => t.trim()).filter(Boolean) }),
  },
  committee: {
    tab: "Committee", last: "F", need: "Name",
    map: (c) => ({ committee: text(c("Committee")), role: text(c("Role / Country")), name: text(c("Name")), org: text(c("Organisation")), photo: text(c("Photo")) }),
  },
  partners: {
    tab: "Partners", last: "E", need: "Name",
    map: (c) => ({ type: text(c("Type")), name: text(c("Name")), logo: text(c("Logo")), url: text(c("Website")) }),
  },
  speakers: {
    tab: "Speakers", last: "H", need: "Name",
    map: (c) => ({
      kind: text(c("Kind")), name: text(c("Name")), designation: text(c("Designation")), org: text(c("Organisation")),
      talk: text(c("Talk title")), photo: text(c("Photo")), url: text(c("Profile link")),
    }),
  },
  gallery: {
    tab: "Gallery", last: "H", need: "Public id",
    map: (c) => ({
      edition: text(c("Edition")), id: text(c("Public id")), caption: text(c("Caption")), w: num(c("Width")) ?? 3, h: num(c("Height")) ?? 2,
      featured: text(c("Featured on home page")) === "Yes",
    }),
  },
};

/** The sheet's id, from its link or the id itself. */
export const sheetId = (link) => (String(link).match(/\/d\/([\w-]+)/)?.[1] ?? String(link)).trim();

/** Reads one tab: its column headings and rows of cells. */
async function readTab(id, { tab, last }, signal) {
  const url =
    `https://docs.google.com/spreadsheets/d/${id}/gviz/tq?tqx=out:json&headers=1` +
    `&sheet=${encodeURIComponent(tab)}&range=A4:${last}&t=${Date.now()}`;
  const res = await fetch(url, { signal, cache: "no-store" });
  const body = await res.text();
  if (!res.ok || !body.includes("setResponse")) {
    throw new Error(`${tab}: the sheet answered ${res.status}. Is it shared as "Anyone with the link can view"?`);
  }
  const data = JSON.parse(body.slice(body.indexOf("{"), body.lastIndexOf("}") + 1));
  if (data.status === "error") throw new Error(`${tab}: ${data.errors?.[0]?.detailed_message ?? "the sheet refused the read"}`);
  return { head: data.table.cols.map((c) => String(c.label ?? "").trim()), rows: data.table.rows.map((r) => r.c ?? []) };
}

/** Turns one tab into a list of content rows: hidden rows (Show = No) and empty rows are left out. */
function rowsOf(name, def, { head, rows }) {
  // An unknown tab name makes Google answer with the first tab, so check the headings are the expected ones.
  const col = (heading) => {
    const i = head.indexOf(heading);
    if (i < 0) throw new Error(`the "${def.tab}" tab has no "${heading}" column (found: ${head.join(", ") || "nothing"})`);
    return i;
  };
  const need = col(def.need);
  const show = head.indexOf("Show");
  return rows
    .filter((r) => text(r[need]) && (show < 0 || yes(r[show])))
    .map((r) => (def.map ? def.map((heading) => r[col(heading)] ?? null) : r));
}

/** Reads the whole sheet and returns the site's content, in the same shape as the files in src/content/sheet. */
export async function readSheet(link, { signal } = {}) {
  const id = sheetId(link);
  const names = Object.keys(TABS);
  const tabs = await Promise.all(names.map((n) => readTab(id, TABS[n], signal)));
  const content = {};
  names.forEach((name, i) => (content[name] = rowsOf(name, TABS[name], tabs[i])));

  // Settings is one value per key. Dates in it are written out in words, so they are read back to ISO form.
  const settings = {};
  const key = tabs[names.indexOf("settings")].head.indexOf("Key");
  const value = tabs[names.indexOf("settings")].head.indexOf("Value");
  for (const r of content.settings) settings[text(r[key])] = text(r[value]);
  for (const k of ["conference.start", "conference.end"]) settings[k] = isoDate(settings[k] ?? "");
  if (settings["conference.start"] && !settings["conference.start"].includes("+")) {
    // The opening time is typed as India time.
    settings["conference.start"] += (settings["conference.start"].includes("T") ? ":00" : "T09:00:00") + "+05:30";
  }
  content.settings = settings;

  for (const k of ["conference.short", "conference.start", "contact.email"]) {
    if (!settings[k]) throw new Error(`Settings has no value for "${k}"`);
  }
  return content;
}
