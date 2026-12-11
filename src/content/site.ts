// Shared facts for the whole site. Change a date or a contact here and every page follows.

// Public address of the site, without a trailing slash. Canonical links, the sitemap and share
// cards all use it. NEXT_PUBLIC_SITE_URL overrides it at build time.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://iconica.christuniversity.in").replace(/\/+$/, "");

// Industry partners, with their logos in public/images/partners.
export const industryPartners = [
  { name: "NVIDIA", logo: "/images/partners/nvidia.png" },
  { name: "HP", logo: "/images/partners/hp.svg" },
  { name: "IBM", logo: "/images/partners/ibm.svg" },
  { name: "Salesforce", logo: "/images/partners/salesforce.svg" },
];

export const conference = {
  short: "ICONICA 2027",
  edition: "Second International Conference on",
  title: "Next-Gen Intelligent Computing and Applications",
  dates: "25–26 November 2027",
  venue: "CHRIST (Deemed to be University), Bengaluru, India",
  organisers: "Department of Computer Science and Centre for Artificial Intelligence",
  industryPartners: industryPartners.map((p) => p.name),
  academicPartner: "Technical University of Applied Sciences Würzburg-Schweinfurt (THWS), Germany",
  city: "Bengaluru, India",
  email: "iconica@christuniversity.in",
  proceedings2026: "https://ieeexplore.ieee.org/xpl/conhome/11736170/proceeding",
  site2026: "https://sites.google.com/christuniversity.in/iconica-2026/home",
  /** The campus on Google Maps. */
  map: "https://maps.google.com/?cid=9822789731671190480",
  /** Google Maps directions to the campus, from wherever the visitor is. */
  directions:
    "https://www.google.com/maps/dir//Christ+University,+Hosur+Main+Road,+Bhavani+Nagar,+Post,+Bengaluru,+Karnataka+560029/@12.9333824,77.5998971,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3bae15b277a93807:0x88518f37b39dabd0!2m2!1d77.6059112!2d12.9344479",
};

export const importantDates = [
  { event: "Full paper submission deadline", short: "Full papers due", iso: "2027-05-31", date: "31 May 2027", note: "Deadline for submitting full research papers." },
  { event: "Notification of acceptance", short: "Acceptance notified", iso: "2027-07-15", date: "15 July 2027", note: "Authors receive the outcome of the review process." },
  { event: "Camera-ready paper submission", short: "Camera-ready papers", iso: "2027-10-15", date: "15 October 2027", note: "Deadline for submitting the camera-ready paper." },
  { event: "Conference", short: "Conference", iso: "2027-11-25", date: "25–26 November 2027", note: "CHRIST (Deemed to be University), Bengaluru, India." },
];

export const tracks = [
  "Artificial Intelligence & Machine Learning",
  "Computational Intelligence",
  "Big Data & Analytics",
  "Cloud & Edge Computing",
  "Internet of Things & Cyber-Physical Systems",
  "Security & Trustworthy AI",
  "Intelligent Healthcare",
  "Sustainable & Emerging Technologies",
];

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
