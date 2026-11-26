import type { NextConfig } from "next";

// Free hosting on GitHub Pages (project site):
// https://leandrofontes545.github.io/trilha-junior/
const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  // Static landing page only — no Node server, no paid hosting required.
  output: "export",
  images: { unoptimized: true },
  basePath: isGithubPages ? "/trilha-junior" : "",
  assetPrefix: isGithubPages ? "/trilha-junior" : "",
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
