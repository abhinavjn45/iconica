import type { NextConfig } from "next";

// Static export: `next build` writes plain HTML, CSS and JS to ./out,
// which can be served from any static host.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
