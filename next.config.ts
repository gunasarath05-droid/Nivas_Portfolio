import type { NextConfig } from "next";

// Static export: the whole site (and the city in public/city) is plain files, deployable anywhere.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
