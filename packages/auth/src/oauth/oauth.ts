import { env } from "@shared/env";

export const oauthLotCookie = "mezatonline_oauth_lot";

export function authCallbackPath(locale: string) {
  return `/${locale}/auth/callback`;
}

export function googleAuthOrigin(configured = env.GOOGLE_AUTH_ORIGIN ?? "") {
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
