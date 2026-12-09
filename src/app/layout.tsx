import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Literata } from "next/font/google";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";
import { cn } from "@/lib/utils";


const display = Literata({ subsets: ["latin"], axes: ["opsz"], variable: "--font-display" });
const text = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-text" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-code" });

export const metadata: Metadata = {
  title: {
    default: "ICONICA 2027 | Next-Gen Intelligent Computing and Applications",
    template: "%s | ICONICA 2027",
  },
  description:
    "ICONICA 2027, the Second International Conference on Next-Gen Intelligent Computing and Applications. 25–26 November 2027, CHRIST (Deemed to be University), Bengaluru, India.",
};

export const viewport: Viewport = { themeColor: "#0e1d3a" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={cn(display.variable, text.variable, mono.variable)}>
      <body>
        <a
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-3 focus:z-50 focus:bg-deep focus:px-3.5 focus:py-2 focus:text-white"
          href="#main"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
