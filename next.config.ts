import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export — produces ./out for Cloudflare Pages.
  // Deploy: npx wrangler pages deploy out --project-name the-receding-user
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  devIndicators: false,
};

export default nextConfig;
