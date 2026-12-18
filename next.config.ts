import type { NextConfig } from "next";

const STATIC_ASSET_HEADERS = [
  { key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" },
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
  },
  async headers() {
    return [
      { source: "/skyline/:path*", headers: STATIC_ASSET_HEADERS },
      { source: "/projects/:path*", headers: STATIC_ASSET_HEADERS },
      { source: "/events/:path*", headers: STATIC_ASSET_HEADERS },
      { source: "/fieldnotes/:path*", headers: STATIC_ASSET_HEADERS },
      { source: "/forus/:path*", headers: STATIC_ASSET_HEADERS },
      { source: "/murph-e/:path*", headers: STATIC_ASSET_HEADERS },
      { source: "/read/:path*", headers: STATIC_ASSET_HEADERS },
      { source: "/sites/:path*", headers: STATIC_ASSET_HEADERS },
    ];
  },
  async redirects() {
    return [
      {
        source: "/forus",
        destination: "https://build.forus.com/ehr-browser-automation-ai-agents",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
