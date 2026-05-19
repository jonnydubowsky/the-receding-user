import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Static export — produces ./out for Cloudflare Pages.
  // Deploy: npx wrangler pages deploy out --project-name the-receding-user
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  devIndicators: false,
  // Pin the workspace root so Next stops walking up to a parent lockfile.
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
