// Photos and aftermovies of past editions, from the Gallery tab and Settings of the ICONICA Google Sheet
// (see derive.ts). Photos are served by Cloudinary, which sizes and converts each one for the screen.
export type { Photo, Video } from "./derive";
export { videoOf, youtubeId } from "./derive";
import { site } from "./site";

export const photosOf = site.photosOf;
export const photos2026 = site.photosOf("2026");
export const featuredPhotos = site.featuredPhotos;
export const photoSrc = site.photoSrc;
export const aftermovie2026 = site.aftermovie2026;
