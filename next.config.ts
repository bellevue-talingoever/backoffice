import type { NextConfig } from "next";

// STATIC_EXPORT=true bouwt een statische site (voor GitHub Pages of een gewone webserver zoals Hetzner).
// NEXT_PUBLIC_BASE_PATH zet de site in een submap, bijv. "/backoffice" op GitHub Pages.
const isStatic = process.env.STATIC_EXPORT === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = isStatic
  ? {
      output: "export",
      basePath,
      trailingSlash: true,
      images: { loader: "custom", loaderFile: "./lib/image-loader.ts" },
    }
  : {};

export default nextConfig;
