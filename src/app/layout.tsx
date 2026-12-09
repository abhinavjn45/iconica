import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Heebo, Poppins } from "next/font/google";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-cormorant" });
const heebo = Heebo({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-heebo" });
const poppins = Poppins({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-poppins" });

export const metadata: Metadata = {
  title: {
    default: "ICONICA 2027 | Next-Gen Intelligent Computing and Applications",
    template: "%s | ICONICA 2027",
  },
  description:
    "ICONICA 2027, the Second International Conference on Next-Gen Intelligent Computing and Applications. 25–26 November 2027, CHRIST (Deemed to be University), Bengaluru, India.",
  icons: { icon: "/images/christ-crest.png" },
};

export const viewport: Viewport = { themeColor: "#0b1f3a" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${heebo.variable} ${poppins.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to main content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
