// Makes web-sized copies of conference photos for the gallery.
//
//   node scripts/prepare-photos.mjs <folder of original photos> [edition, default 2026]
//
// For each JPEG, PNG or WebP in the folder it writes media-out/<edition>/thumb/<name>.webp (within 900 x 700 px)
// and media-out/<edition>/large/<name>.webp (at most 1800 px on the long side), then prints the
// entries to paste into src/content/gallery.ts. Fill in each `alt` by hand. Upload media-out/<edition>
// to the media bucket; media-out itself is not committed. Only needed for R2: Cloudinary sizes photos itself.

import { mkdir, readdir } from "node:fs/promises";
import { basename, extname, join } from "node:path";
import sharp from "sharp";

const [src, edition = "2026"] = process.argv.slice(2);
if (!src) {
  console.error("Usage: node scripts/prepare-photos.mjs <folder> [edition]");
  process.exit(1);
}

const out = join("media-out", edition);
await mkdir(join(out, "thumb"), { recursive: true });
await mkdir(join(out, "large"), { recursive: true });

const files = (await readdir(src)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort();
const entries = [];
for (const [i, file] of files.entries()) {
  const name = `${edition}-${String(i + 1).padStart(3, "0")}`;
  const input = sharp(join(src, file)).rotate(); // apply the camera's orientation
  await input.clone().resize({ width: 900, height: 700, fit: "inside", withoutEnlargement: true }).webp({ quality: 72 }).toFile(join(out, "thumb", `${name}.webp`));
  const large = await input
    .clone()
    .resize({ width: 1800, height: 1800, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 78 })
    .toFile(join(out, "large", `${name}.webp`));
  entries.push(`  { name: "${name}", alt: "${basename(file, extname(file))}", w: ${large.width}, h: ${large.height} },`);
  console.error(`${file} -> ${name}`);
}

console.log(`export const photos${edition}: Photo[] = [\n${entries.join("\n")}\n];`);
