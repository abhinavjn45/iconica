// Turns the content of the ICONICA Google Sheet into what the pages show.
//
// The same function runs twice: when the site is built, on the copy saved in ./sheet, and in the browser
// on the sheet read live (components/LiveContent.tsx), so a page and its live update always agree.
import uploaded from "./cloudinary.json";

export type Settings = Record<string, string>;
export type DateRow = { key: string; event: string; short: string; date: string; end: string; shown: string; note: string; bar: boolean };
export type FeeRow = {
  category: string;
  inr: number | null;
  usd: number | null;
  earlyInr: number | null;
  earlyUsd: number | null;
  earlyUntil: string;
  includes: string;
};
export type UpdateRow = { lead: string; text: string; link: string };
export type ContactRow = { name: string; phone: string; tel: string; role: string; email: string };
export type TrackRow = { name: string; topics: string[] };
export type CommitteeRow = { committee: string; role: string; name: string; org: string; photo: string };
export type Partner = { type: string; name: string; logo: string; url: string };
export type Speaker = { kind: string; name: string; designation: string; org: string; talk: string; photo: string; url: string };
export type GalleryRow = { edition: string; id: string; caption: string; w: number; h: number; featured: boolean };

/** Everything the sheet holds, one entry per tab. */
export type Content = {
  settings: Settings;
  dates: DateRow[];
  fees: FeeRow[];
  updates: UpdateRow[];
  contacts: ContactRow[];
  tracks: TrackRow[];
  committee: CommitteeRow[];
  partners: Partner[];
  speakers: Speaker[];
  gallery: GalleryRow[];
};

export type Person = { name: string; role: string; org: string; image: string };
export type Committee = { title: string; people: Person[] };
export type Photo = {
  /** The photo's Cloudinary public id (or, on R2, its file name without extension). */
  name: string;
  /** What the photo shows: its caption, also read out by screen readers. */
  alt: string;
  /** Width and height of the original, so the wall can keep its shape before it loads. */
  w: number;
  h: number;
};

// The committees in the order the committee page lays them out; the page relies on this order. Each is
// listed by the names the sheet's Committee column may give it, the current name first.
const COMMITTEES = [
  ["Chief Patron & Patrons"],
  ["Conference Leadership"],
  ["Technical Advisory Committee", "Technical Advisory Committee Chairs", "Technical Programme Committee Chairs"],
  ["Steering Committee"],
  ["Organising Committee Chairs"],
];

// Files from public/images that have been uploaded to Cloudinary (scripts/upload-images.mjs), by their
// path under public/images, e.g. "committee/jane.jpg" → "iconica/committee/jane".
const onCloudinary = uploaded as Record<string, string>;

const GALLERY_SIZES = { thumb: "c_limit,w_900,h_700,f_auto,q_auto", large: "c_limit,w_1800,h_1800,f_auto,q_auto" };

/** A YouTube video id from a link of any usual form, or the id itself. */
export function youtubeId(link: string) {
  const m = link.match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/);
  return m ? m[1] : /^[\w-]{11}$/.test(link.trim()) ? link.trim() : "";
}

/**
 * A video on YouTube or Vimeo. An unlisted Vimeo video also needs its hash: the second part of its link
 * (vimeo.com/<id>/<hash>) or the h= in its player link.
 */
export type Video = { host: "youtube"; id: string } | { host: "vimeo"; id: string; hash: string };

/** The video a link points to, from a YouTube or Vimeo link of any usual form; null when there is none. */
export function videoOf(link: string): Video | null {
  const text = link.trim();
  const vimeo = text.match(/vimeo\.com\/(?:[^?#]*\/)?(\d{6,})(?:\/([\da-f]{6,}))?/i);
  if (vimeo) return { host: "vimeo", id: vimeo[1], hash: vimeo[2] ?? text.match(/[?&]h=([\da-f]+)/i)?.[1] ?? "" };
  const id = youtubeId(text);
  return id ? { host: "youtube", id } : null;
}

export function derive(content: Content) {
  const settings = content.settings;
  /** A value from the Settings tab, or "" when it is empty. */
  const setting = (key: string): string => settings[key] ?? "";
  const on = (key: string) => setting(key).toLowerCase() === "yes";
  const cloud = setting("media.cloudinaryCloud");

  /** An image on Cloudinary by its public id, with the given transformation. */
  const cloudinary = (id: string, transform: string) =>
    `https://res.cloudinary.com/${cloud}/image/upload/${transform ? transform + "/" : ""}${id}`;

  /**
   * A photo or logo named in the sheet or the code: a full link, a Cloudinary public id, or a file in
   * public/images/<folder> (served from Cloudinary once it has been uploaded there).
   */
  const media = (ref: string, folder = "", transform = "f_auto,q_auto") => {
    if (!ref) return "";
    if (/^https?:\/\//.test(ref)) return ref; // images on other websites stay there
    const file = ref.startsWith("/images/") ? ref.slice("/images/".length) : ref.startsWith("/") ? "" : /^[^/]+\.\w{3,4}$/.test(ref) ? `${folder ? folder + "/" : ""}${ref}` : "";
    if (file) {
      if (!onCloudinary[file] || !cloud) return `/images/${file}`;
      // Logos drawn as SVG stay SVG, so they are sharp at any size.
      return file.endsWith(".svg") ? cloudinary(onCloudinary[file] + ".svg", "") : cloudinary(onCloudinary[file], transform);
    }
    if (ref.startsWith("/")) return ref;
    if (setting("media.provider") === "r2") return `${setting("media.r2Url").replace(/\/+$/, "")}/${ref}`;
    return cloudinary(ref, transform);
  };

  const industryPartners = content.partners
    .filter((p) => p.type === "Industry partner")
    .map((p) => ({ name: p.name, logo: media(p.logo, "partners"), url: p.url }));

  const conference = {
    short: setting("conference.short"),
    edition: setting("conference.edition"),
    title: setting("conference.title"),
    dates: setting("conference.dates"),
    /** Opening time, with its zone; the countdown runs to it. */
    start: setting("conference.start"),
    end: setting("conference.end"),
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

  const importantDates = content.dates.map((d) => ({
    key: d.key,
    event: d.event,
    short: d.short,
    iso: d.date,
    date: d.shown,
    note: d.note,
    bar: d.bar,
  }));

  const committees: Committee[] = COMMITTEES.map((names) => ({
    title: names[0],
    people: content.committee
      .filter((r) => names.includes(r.committee))
      .map((r) => ({ name: r.name, role: r.role, org: r.org, image: media(r.photo, "committee", "c_limit,w_480,f_auto,q_auto") })),
  }));

  const photosOf = (edition: string): Photo[] =>
    content.gallery.filter((r) => r.edition === edition).map((r) => ({ name: r.id, alt: r.caption, w: r.w, h: r.h }));

  return {
    setting,
    media,
    conference,
    importantDates,
    /** A date from the Important Dates tab by its key, as shown on the site. */
    dateOf: (key: string) => importantDates.find((d) => d.key === key),
    tracks: content.tracks.map((t) => t.name),
    trackTopics: content.tracks,
    contacts: content.contacts,
    partnerList: content.partners,
    industryPartners,
    /** Notices for the scrolling bar: the dates marked for it, then the Updates Bar tab. */
    updates: on("updatesBar.show")
      ? [
          ...importantDates.filter((d) => d.bar).map((d) => ({ lead: d.short, text: `${d.date}.`, link: "/important-dates/" })),
          ...content.updates,
        ]
      : [],
    submission: { portal: setting("submission.portal"), pageLimit: setting("submission.pageLimit") },
    registration: {
      open: on("registration.open"),
      link: setting("registration.link"),
      indianPayment: setting("registration.indianPayment"),
      internationalPayment: setting("registration.internationalPayment"),
      refundPolicy: setting("registration.refundPolicy"),
      fees: content.fees,
    },
    speakers: content.speakers,
    committees,
    photosOf,
    /** Photos marked for the home page. */
    featuredPhotos: content.gallery.filter((r) => r.featured).map((r) => ({ name: r.id, alt: r.caption, w: r.w, h: r.h })),
    /** A gallery photo, small for the wall or large for the viewer. */
    photoSrc: (p: Photo, size: keyof typeof GALLERY_SIZES, edition = "2026") =>
      setting("media.provider") === "r2"
        ? `${setting("media.r2Url").replace(/\/+$/, "")}/${edition}/${size}/${p.name}.webp`
        : cloudinary(p.name, GALLERY_SIZES[size]),
    /** The ICONICA 2026 aftermovie, from a YouTube or Vimeo link in Settings. */
    aftermovie2026: videoOf(setting("past.2026.aftermovie")),
  };
}

export type Site = ReturnType<typeof derive>;
