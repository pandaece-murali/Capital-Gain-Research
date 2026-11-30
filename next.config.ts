import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  async rewrites() {
    return [
      {
        source: "/channel",
        destination: "/join",
      },
      {
        source: "/telegram",
        destination: "/join",
      },
    ];
  },
};

export default nextConfig;
