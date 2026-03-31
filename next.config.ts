import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // Enabled for S3 Deployment
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
