import { googleAuthOrigin as readGoogleAuthOrigin } from "@shared/auth/oauth";
import { env } from "@shared/env/mezatonline";

export { authCallbackPath, oauthLotCookie } from "@shared/auth/oauth";

export function googleAuthOrigin() {
  return readGoogleAuthOrigin(env.MEZATONLINE_AUTH_ORIGIN ?? "");
}
