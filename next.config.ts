import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Tijdelijk: zodra de Meet & Play-link bekend is, hier invullen.
      { source: "/baan-huren", destination: "/spelen", permanent: false },
    ];
  },
};

export default nextConfig;
