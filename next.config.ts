import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Allow sharp and @resvg/resvg-js native modules
  serverExternalPackages: [
    "sharp",
    "@resvg/resvg-js",
    // Optional storage SDKs — dynamically imported only when STORAGE_TYPE is set
    "@aws-sdk/client-s3",
    "cloudinary",
  ],
};

export default nextConfig;
