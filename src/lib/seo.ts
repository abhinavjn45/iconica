import type { Metadata } from "next";
import { conference, siteUrl } from "@/content/site";

export const siteName = conference.short;
export const siteDescription =
  "ICONICA 2027, the Second International Conference on Next-Gen Intelligent Computing and Applications. 25–26 November 2027, CHRIST (Deemed to be University), Bengaluru, India. Organised by the Department of Computer Science and Centre for Artificial Intelligence. Technically co-sponsored by IEEE. Academic partner: THWS.";

/** The share card shown when a link to the site is posted (1200 × 630). */
export const shareImage = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: "ICONICA 2027: Next-Gen Intelligent Computing and Applications, 25–26 November 2027, CHRIST (Deemed to be University), Bengaluru",
};

/** Absolute URL for a path on this site. */
export const abs = (path: string) => `${siteUrl}${path}`;

/**
 * Metadata for one page: title, description, canonical link and matching share-card fields.
 * `path` is the page's own path with its trailing slash, for example "/venue/".
 */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const full = `${title} | ${siteName}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName, locale: "en_IN", url: path, title: full, description, images: [shareImage] },
    twitter: { card: "summary_large_image", title: full, description, images: [shareImage] },
  };
}

/** Serialise structured data for a <script type="application/ld+json"> tag. */
export const jsonLd = (data: object) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
