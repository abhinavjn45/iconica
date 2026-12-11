// Photos and aftermovies of past editions, from the Gallery tab and Settings of the ICONICA Google Sheet.
//
// Photos are served by Cloudinary, which sizes and converts each one for the screen: the Gallery tab
// gives each photo's public id, caption, width and height. If Settings › media.provider is "r2", photos
// are read from Settings › media.r2Url instead, as made by scripts/prepare-photos.mjs.
import galleryRows from "./sheet/gallery.json";
import { setting } from "./site";

type Row = { edition: string; id: string; caption: string; w: number; h: number; featured: boolean };
const rows: Row[] = galleryRows;

export type Photo = {
  /** The photo's Cloudinary public id (or, on R2, its file name without extension). */
  name: string;
  /** What the photo shows: its caption, also read out by screen readers. */
  alt: string;
  /** Width and height of the original, so the wall can keep its shape before it loads. */
  w: number;
  h: number;
};

/** The photos of one edition, in the order of the sheet. */
export const photosOf = (edition: string): Photo[] =>
  rows.filter((r) => r.edition === edition).map((r) => ({ name: r.id, alt: r.caption, w: r.w, h: r.h }));

export const photos2026 = photosOf("2026");

/** Photos marked for the home page. */
export const featuredPhotos: Photo[] = rows.filter((r) => r.featured).map((r) => ({ name: r.id, alt: r.caption, w: r.w, h: r.h }));

const sizes = { thumb: "c_limit,w_900,h_700,f_auto,q_auto", large: "c_limit,w_1800,h_1800,f_auto,q_auto" };

export function photoSrc(p: Photo, size: keyof typeof sizes, edition = "2026") {
  if (setting("media.provider") === "r2") return `${setting("media.r2Url").replace(/\/+$/, "")}/${edition}/${size}/${p.name}.webp`;
  return `https://res.cloudinary.com/${setting("media.cloudinaryCloud")}/image/upload/${sizes[size]}/${p.name}`;
}

/** A YouTube video id from a link of any usual form, or the id itself. */
export function youtubeId(link: string) {
  const m = link.match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/);
  return m ? m[1] : /^[\w-]{11}$/.test(link.trim()) ? link.trim() : "";
}

export const aftermovie2026 = youtubeId(setting("past.2026.aftermovie"));
