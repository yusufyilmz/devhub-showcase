export const oauthLotCookie = "mystudio_oauth_lot";

/** Validate the configured Google origin and build callback paths */
export function authCallbackPath(locale: string) {
  return `/${locale}/auth/callback`;
}

export function googleAuthOrigin(configured: string) {
  try {
    const url = new URL(configured);
    const isOrigin = configured === url.origin || configured === `${url.origin}/`;
    const isLoopback = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
    if (isOrigin && (url.protocol === "https:" || (url.protocol === "http:" && isLoopback))) {
      return url.origin;
    }
  } catch {
    // Google sign-in is optional. An invalid origin leaves it disabled.
  }

  return undefined;
}
