// Shared facts for the whole site. Dates, contacts, fees, people and photos come from the ICONICA Google
// Sheet, so change them there, not here: `npm run content` saves the sheet into ./sheet for the build, and
// open pages keep reading it live (components/LiveContent.tsx). derive.ts turns it into what pages show.
import settings from "./sheet/settings.json";
import dates from "./sheet/dates.json";
import fees from "./sheet/fees.json";
import updates_ from "./sheet/updates.json";
import contacts_ from "./sheet/contacts.json";
import tracks_ from "./sheet/tracks.json";
import committee from "./sheet/committee.json";
import partners_ from "./sheet/partners.json";
import speakers_ from "./sheet/speakers.json";
import gallery from "./sheet/gallery.json";
import source from "./sheet/source.json";
import { derive, type Content } from "./derive";

export type { Content, Partner, Person, Committee, Photo, Speaker, Site } from "./derive";

// Public address of the site, without a trailing slash. Canonical links, the sitemap and share
// cards all use it. NEXT_PUBLIC_SITE_URL overrides it at build time.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://iconica.christuniversity.in").replace(/\/+$/, "");

/** The sheet's id, for reading it live in the browser. */
export const sheetId: string = source.sheet;

/** The sheet as saved at build time. */
export const snapshot: Content = {
  settings,
  dates,
  fees,
  updates: updates_,
  contacts: contacts_,
  tracks: tracks_,
  committee,
  partners: partners_,
  speakers: speakers_,
  gallery,
} as Content;

/** The site as built. Pages that update live read the same values through useSite() instead. */
export const site = derive(snapshot);
export const {
  setting,
  media,
  conference,
  importantDates,
  dateOf,
  tracks,
  trackTopics,
  contacts,
  partnerList,
  industryPartners,
  updates,
  submission,
  registration,
  speakers,
} = site;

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
