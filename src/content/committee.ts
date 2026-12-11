// The Organising Committee page, from the Committee tab of the ICONICA Google Sheet (see site.ts).
import rows from "./sheet/committee.json";
import { media } from "./site";

export type Person = { name: string; role: string; org: string; image: string };
export type Committee = { title: string; people: Person[] };

// The committees in the order the page lays them out; the page relies on this order.
const order = [
  "Chief Patron & Patrons",
  "Conference Leadership",
  "Technical Programme Committee Chairs",
  "Steering Committee",
  "Organising Committee Chairs",
];

export const committees: Committee[] = order.map((title) => ({
  title,
  people: rows
    .filter((r) => r.committee === title)
    .map((r) => ({ name: r.name, role: r.role, org: r.org, image: media(r.photo, "committee", "c_fill,g_face,w_480,h_600,f_auto,q_auto") })),
}));
