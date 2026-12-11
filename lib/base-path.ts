// Keep this in sync with next.config.ts. The site is served from the custom
// domain tropiconuts.growthoriginator.in at the domain root (see CNAME), so
// basePath is always empty — next/image doesn't auto-prefix local image src
// with basePath (unlike next/link, which handles it for us), which is why
// this helper exists at all.
export const basePath = "";

export const withBasePath = (path: string) => `${basePath}${path}`;
