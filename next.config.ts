import type { NextConfig } from "next";

// Set NEXT_PUBLIC_GITHUB_PAGES=true for the static export published to the
// gh-pages branch — a normal `next build` (e.g. for Vercel) stays export-free.
// The site is served from the custom domain tropiconuts.growthoriginator.in
// (see CNAME) at the domain root, not from the default
// digitalsmartdesk-cmyk.github.io/tropiconuts/ project-pages subpath, so no
// basePath is needed — a non-empty basePath here would 404 every asset.
const isGithubPages = process.env.NEXT_PUBLIC_GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  ...(isGithubPages && {
    output: "export",
    trailingSlash: true,
  }),
  images: {
    unoptimized: isGithubPages,
  },
};

export default nextConfig;
