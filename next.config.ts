import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static landing page only — no Node server routes in production builds.
  output: "export",
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
