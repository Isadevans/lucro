import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "rifei.imgix.net",
        pathname: "/uploads/**",
      },
    ],
  },
};

export default nextConfig;
