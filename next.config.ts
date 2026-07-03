import type { NextConfig } from "next";

// Set NEXT_PUBLIC_GITHUB_PAGES=true only for the static export that gets
// published to digitalsmartdesk-cmyk.github.io/tropiconuts/ — a normal
// `next build` (e.g. for Vercel) stays basePath-free. Must be NEXT_PUBLIC_*
// so client components (lib/base-path.ts) see the same value after hydration
// — a server-only env var would be "" in the browser bundle and break image
// src on any client-rendered component.
const isGithubPages = process.env.NEXT_PUBLIC_GITHUB_PAGES === "true";
const basePath = isGithubPages ? "/tropiconuts" : "";

const nextConfig: NextConfig = {
  ...(isGithubPages && {
    output: "export",
    basePath,
    trailingSlash: true,
  }),
  images: {
    unoptimized: isGithubPages,
  },
};

export default nextConfig;
