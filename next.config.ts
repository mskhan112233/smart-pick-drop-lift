import type { NextConfig } from "next";

// Static export for GitHub Pages. Build with
// NEXT_PUBLIC_BASE_PATH=/smart-pick-drop-lift so assets resolve
// under https://mskhan112233.github.io/smart-pick-drop-lift/
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  assetPrefix: basePath || undefined,
  images: { unoptimized: true },
};

export default nextConfig;
