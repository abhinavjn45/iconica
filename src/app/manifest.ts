import type { MetadataRoute } from "next";
import { siteDescription } from "@/lib/seo";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ICONICA 2027: Next-Gen Intelligent Computing and Applications",
    short_name: "ICONICA 2027",
    description: siteDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#fbfaf7",
    theme_color: "#0e1d3a",
    icons: [
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
