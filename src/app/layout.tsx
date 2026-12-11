import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import LiveContent from "@/components/LiveContent";
import Header from "@/components/Header";
import ScrollProgress from "@/components/ScrollProgress";
import "./globals.css";
import { siteUrl } from "@/content/site";
import { abs, jsonLd, shareImage, siteDescription, siteName } from "@/lib/seo";
import { cn } from "@/lib/utils";

// Inter for text and Newsreader for headings, kept in the repository (Latin subset, variable weight) so that
// neither the build nor the dev server has to reach Google Fonts.
const display = localFont({
  src: "./fonts/newsreader-latin.woff2",
  weight: "200 800",
  variable: "--font-display",
  fallback: ["Georgia", "serif"],
});
const text = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  variable: "--font-text",
  fallback: ["Segoe UI", "Arial", "sans-serif"],
});

const homeTitle = "ICONICA 2027 | Next-Gen Intelligent Computing and Applications";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: homeTitle, template: "%s | ICONICA 2027" },
  description: siteDescription,
  applicationName: siteName,
  category: "Academic conference",
  keywords: [
    "ICONICA 2027",
    "ICONICA",
    "Next-Gen Intelligent Computing and Applications",
    "international conference",
    "IEEE conference",
    "call for papers",
    "artificial intelligence",
    "machine learning",
    "computational intelligence",
    "big data analytics",
    "cloud and edge computing",
    "Internet of Things",
    "trustworthy AI",
    "CHRIST University",
    "Bengaluru",
  ],
  authors: [
    { name: "Department of Computer Science and Centre for Artificial Intelligence, CHRIST (Deemed to be University)", url: "https://christuniversity.in" },
    { name: "Adarsh Gupta", url: "https://adarshg.dev" },
  ],
  creator: "Department of Computer Science and Centre for Artificial Intelligence, CHRIST (Deemed to be University)",
  publisher: "CHRIST (Deemed to be University)",
  formatDetection: { telephone: false, address: false, email: false },
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName, locale: "en_IN", url: "/", title: homeTitle, description: siteDescription, images: [shareImage] },
  twitter: { card: "summary_large_image", title: homeTitle, description: siteDescription, images: [shareImage] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

// The site and its publisher, for search engines.
const siteData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": abs("/#website"),
      url: abs("/"),
      name: siteName,
      alternateName: "International Conference on Next-Gen Intelligent Computing and Applications",
      description: siteDescription,
      inLanguage: "en",
      publisher: { "@id": abs("/#organizer") },
      // Who designed and built the website.
      creator: { "@type": "Person", name: "Adarsh Gupta", url: "https://adarshg.dev" },
    },
    {
      "@type": "CollegeOrUniversity",
      "@id": abs("/#organizer"),
      name: "CHRIST (Deemed to be University)",
      url: "https://christuniversity.in",
      logo: abs("/images/christ-logo.png"),
      address: {
        "@type": "PostalAddress",
        streetAddress: "Dharmaram College Post, Hosur Road",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        postalCode: "560029",
        addressCountry: "IN",
      },
    },
  ],
};

export const viewport: Viewport = { themeColor: "#081330" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={cn(display.variable, text.variable)}>
      <body id="top">
        {/* Without JavaScript nothing would reveal the animated blocks, so show them. */}
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <a
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-3 focus:z-50 focus:bg-deep focus:px-3.5 focus:py-2 focus:text-white"
          href="#main"
        >
          Skip to main content
        </a>
        <ScrollProgress />
        {/* Content from the Google Sheet, kept up to date while the page is open. */}
        <LiveContent>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </LiveContent>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(siteData)} />
      </body>
    </html>
  );
}
