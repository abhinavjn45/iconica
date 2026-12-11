// Shared facts for the whole site. Dates, contacts, fees and the like come from the ICONICA Google Sheet
// (see the note below), so change them there, not here.
import settings from "./sheet/settings.json";
import dates from "./sheet/dates.json";
import partnerRows from "./sheet/partners.json";
import trackRows from "./sheet/tracks.json";
import contactRows from "./sheet/contacts.json";
import updateRows from "./sheet/updates.json";
import feeRows from "./sheet/fees.json";
import speakerRows from "./sheet/speakers.json";

// Public address of the site, without a trailing slash. Canonical links, the sitemap and share
// cards all use it. NEXT_PUBLIC_SITE_URL overrides it at build time.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://iconica.christuniversity.in").replace(/\/+$/, "");

// Everything that changes often comes from the ICONICA Google Sheet: `npm run content` saves its tabs
// as JSON in ./sheet (see scripts/fetch-content.mjs). This file turns them into what the pages use.

/** A value from the Settings tab, or "" when it is empty. */
export const setting = (key: string): string => (settings as Record<string, string>)[key] ?? "";
const on = (key: string) => setting(key).toLowerCase() === "yes";

/** A photo or logo named in the sheet: a Cloudinary public id, a file in public/images/<folder>, or a full link. */
export function media(ref: string, folder: string, transform = "f_auto,q_auto") {
  if (!ref) return "";
  if (/^https?:\/\//.test(ref) || ref.startsWith("/")) return ref;
  if (/^[^/]+\.(png|jpe?g|svg|webp|gif|avif)$/i.test(ref)) return `/images/${folder}/${ref}`;
  if (setting("media.provider") === "r2") return `${setting("media.r2Url").replace(/\/+$/, "")}/${ref}`;
  return `https://res.cloudinary.com/${setting("media.cloudinaryCloud")}/image/upload/${transform}/${ref}`;
}

export type Partner = { type: string; name: string; logo: string; url: string };
export const partnerList: Partner[] = partnerRows;
// Industry partners, with their logos.
export const industryPartners = partnerList
  .filter((p) => p.type === "Industry partner")
  .map((p) => ({ name: p.name, logo: media(p.logo, "partners"), url: p.url }));

export const conference = {
  short: setting("conference.short"),
  edition: setting("conference.edition"),
  title: setting("conference.title"),
  dates: setting("conference.dates"),
  /** Opening time, with its zone; the countdown runs to it. */
  start: setting("conference.start"),
  venue: setting("conference.venue"),
  organisers: setting("conference.organisers"),
  industryPartners: industryPartners.map((p) => p.name),
  academicPartner: setting("conference.academicPartner"),
  city: setting("conference.city"),
  email: setting("contact.email"),
  linkedin: setting("contact.linkedin"),
  proceedings2026: setting("past.2026.proceedings"),
  site2026: setting("past.2026.site"),
  /** The campus on Google Maps. */
  map: setting("links.map"),
  /** Google Maps directions to the campus, from wherever the visitor is. */
  directions: setting("links.directions"),
};

export const importantDates = dates.map((d) => ({
  key: d.key,
  event: d.event,
  short: d.short,
  iso: d.date,
  date: d.shown,
  note: d.note,
  bar: d.bar,
}));

/** A date from the Important Dates tab by its key, as shown on the site. */
export const dateOf = (key: string) => importantDates.find((d) => d.key === key);

export const tracks = trackRows.map((t) => t.name);
export const trackTopics = trackRows;

export const contacts = contactRows;

/** Notices for the scrolling bar: the dates marked for it, then the Updates Bar tab. */
export const updates = on("updatesBar.show")
  ? [
      ...importantDates.filter((d) => d.bar).map((d) => ({ lead: d.short, text: `${d.date}.`, link: "/important-dates/" })),
      ...updateRows,
    ]
  : [];

export const submission = { portal: setting("submission.portal"), pageLimit: setting("submission.pageLimit") };

export const registration = {
  open: on("registration.open"),
  link: setting("registration.link"),
  indianPayment: setting("registration.indianPayment"),
  internationalPayment: setting("registration.internationalPayment"),
  refundPolicy: setting("registration.refundPolicy"),
  fees: feeRows,
};

export type Speaker = { kind: string; name: string; designation: string; org: string; talk: string; photo: string; url: string };
export const speakers: Speaker[] = speakerRows;

export type NavLink = { label: string; href: string; external?: boolean };
export type NavEntry = NavLink | { label: string; items: NavLink[] };

const about: NavLink[] = [
  { label: "About ICONICA 2027", href: "/about/" },
  { label: "Organising Committee", href: "/committee/" },
  { label: "About IEEE", href: "/ieee/" },
  { label: "IEEE Computational Intelligence Society", href: "/ieee-cis/" },
  { label: "CHRIST University", href: "https://christuniversity.in/history", external: true },
];

const authors: NavLink[] = [
  { label: "Call for Papers", href: "/call-for-papers/" },
  { label: "Important Dates", href: "/important-dates/" },
  { label: "Guidelines for Submission", href: "/submission-guidelines/" },
  { label: "Registration and Fee", href: "/registration/" },
  { label: "Venue and Travel", href: "/venue/" },
  { label: "Activities at a Glance", href: "/programme/" },
];

const partners: NavLink[] = [
  { label: "Call for Sponsors", href: "/sponsors/" },
  { label: "Activities at a Glance", href: "/programme/" },
  { label: "Venue and Travel", href: "/venue/" },
  { label: "About ICONICA 2027", href: "/about/" },
];

const past: NavLink[] = [
  { label: "ICONICA 2026 Gallery", href: "/iconica-2026/" },
  { label: "ICONICA 2026 website", href: conference.site2026, external: true },
  { label: "ICONICA 2026 proceedings (IEEE Xplore)", href: conference.proceedings2026, external: true },
];

export const sections = { about, authors, partners, past };
export const sectionNames = { about: "About", authors: "For authors", partners: "Partners", past: "Past Editions" };
export type SectionKey = keyof typeof sections;

export const mainNav: NavEntry[] = [
  { label: "Home", href: "/" },
  { label: "About", items: about },
  { label: "Call for Papers", href: "/call-for-papers/" },
  { label: "Author’s Hub", items: authors.slice(1) },
  { label: "Sponsors", href: "/sponsors/" },
  { label: "Past Editions", items: past },
];
