import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "cdn.zochil.shop" },
      { protocol: "https", hostname: "winghousemongolia.com" },
      { protocol: "https", hostname: "api.zochil.io" },
    ],
  },
};

export default nextConfig;
