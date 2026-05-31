import type { NextConfig } from "next";

/**
 * The repo name. When deploying to GitHub Pages as a *project* site, the app is
 * served from https://<user>.github.io/<repo>/, so we need basePath/assetPrefix.
 * The deploy workflow sets GITHUB_PAGES=true; local dev/build leave it unset and
 * serve from the root path.
 */
const repo = "summers-vision";
const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  // Produce a fully static site in `out/` — works on GitHub Pages, Cloudflare
  // Pages, or any static host. No Node server required.
  output: "export",

  // GitHub Pages can't run Next.js image optimization, so serve images as-is.
  images: { unoptimized: true },

  // Avoid redirects that GitHub Pages can't perform; emit /about/index.html etc.
  trailingSlash: true,

  basePath: isGithubPages ? `/${repo}` : "",
  assetPrefix: isGithubPages ? `/${repo}/` : "",
};

export default nextConfig;
