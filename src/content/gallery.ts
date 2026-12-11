// Photos and the aftermovie of ICONICA 2026, shown on /iconica-2026/.
//
// The photos are not kept in this repository. Run `node scripts/prepare-photos.mjs <folder>` on the
// original photos: it writes a small and a large WebP of each into ./media-out/2026 and prints the
// entries for `photos` below. Upload the thumb and large folders to the media bucket, then paste
// the entries here.

// Where the photos are served from, without a trailing slash, e.g. https://media.example.org.
// NEXT_PUBLIC_MEDIA_URL overrides it at build time.
export const mediaUrl = (process.env.NEXT_PUBLIC_MEDIA_URL ?? "").replace(/\/+$/, "");

// The YouTube video id of the aftermovie (the part after "v=" in its link). Empty until it is uploaded.
export const aftermovie2026 = "";

export type Photo = {
  /** File name without extension: the photo is at {mediaUrl}/2026/thumb/{name}.webp and …/large/{name}.webp. */
  name: string;
  /** What the photo shows, for screen readers. */
  alt: string;
  /** Width and height of the large version, so the layout does not jump while it loads. */
  w: number;
  h: number;
};

export const photos2026: Photo[] = [];

export const photoSrc = (p: Photo, size: "thumb" | "large") => `${mediaUrl}/2026/${size}/${p.name}.webp`;
