// Keep this in sync with next.config.ts — next/image doesn't auto-prefix
// local image src with basePath (unlike next/link, which handles it for us).
export const basePath = process.env.NEXT_PUBLIC_GITHUB_PAGES === "true" ? "/tropiconuts" : "";

export const withBasePath = (path: string) => `${basePath}${path}`;
