import type { MetadataRoute } from "next";
import { abs } from "@/lib/seo";

export const dynamic = "force-static";

// Every page on the site, most important first.
const pages: [path: string, priority: number][] = [
  ["/", 1],
  ["/call-for-papers/", 0.9],
  ["/important-dates/", 0.9],
  ["/submission-guidelines/", 0.8],
  ["/registration/", 0.8],
  ["/programme/", 0.7],
  ["/venue/", 0.7],
  ["/committee/", 0.7],
  ["/about/", 0.7],
  ["/sponsors/", 0.6],
  ["/iconica-2026/", 0.5],
  ["/ieee/", 0.4],
  ["/ieee-cis/", 0.4],
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return pages.map(([path, priority]) => ({ url: abs(path), lastModified, changeFrequency: "weekly", priority }));
}
