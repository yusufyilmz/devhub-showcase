/** Private studio routes. A trailing boundary keeps `/studio-engineer` a public username. */
export const isStudioPath = (path: string) => path === "/studio" || path.startsWith("/studio/");

/** The proxy overwrites this header from the actual pathname. */
export const isPlatformPath = (path: string) =>
  path === "/" ||
  path === "/tr" ||
  path === "/login" ||
  path === "/auth/privacy" ||
  path === "/auth/terms" ||
  isStudioPath(path) ||
  /^\/[a-z0-9-]+\/(?:access|chat)$/.test(path) ||
  path === "/portfolios/examples" ||
  path.startsWith("/portfolios/examples/");

/** Public content and draft previews use their website appearance. */
export function getRouteAppearance(path: string) {
  const pathname = path.replace(/\/$/, "") || "/";
  const hasPlatformAppearance =
    isPlatformPath(pathname) &&
    !pathname.startsWith("/portfolios/examples/") &&
    (isStudioPath(pathname) || !/^\/[^/]+\/chat$/.test(pathname)) &&
    !/^\/studio\/sites\/[^/]+\/pages\/[^/]+\/preview$/.test(pathname);

  return hasPlatformAppearance
    ? { defaultBrand: "platform" as const, defaultTheme: "dark" as const }
    : { defaultBrand: undefined, defaultTheme: "light" as const };
}
