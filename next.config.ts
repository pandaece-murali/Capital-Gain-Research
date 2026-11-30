import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  async rewrites() {
    return [
      {
        source: "/join",
        destination: "/telugu-stock-market-learning",
      },
      {
        source: "/channel",
        destination: "/telugu-stock-market-learning",
      },
      {
        source: "/telegram",
        destination: "/telugu-stock-market-learning",
      },
    ];
  },
};

export default nextConfig;
