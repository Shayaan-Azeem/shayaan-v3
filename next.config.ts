import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
