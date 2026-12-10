import type { NextConfig } from "next";

// STATIC_EXPORT=true bouwt een statische site (voor GitHub Pages of een gewone webserver zoals Hetzner).
const isStatic = process.env.STATIC_EXPORT === "true";

const nextConfig: NextConfig = isStatic
  ? { output: "export", images: { unoptimized: true }, trailingSlash: true }
  : {};

export default nextConfig;
