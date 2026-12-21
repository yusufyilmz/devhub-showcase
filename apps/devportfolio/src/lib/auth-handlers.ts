import { isIP } from "node:net";

import { ProfileAccessError, requireUserProfileWorkspace } from "@internal/lib/services/profile";
import { allowPasswordSignIn } from "@internal/lib/services/rate-limits";
import { createAuthHandlers } from "@mystudio/services/auth/handlers";

import { appConfig } from "../config";
import { env } from "../env";
import { sameOrigin, withLayout } from "../utils/origins";
import { createClient } from "./auth";

export const layoutCookie = appConfig.cookies.layout.name;

function clientAddress(request: Request) {
  const hosted = env.VERCEL_ENV === "production" || env.VERCEL_ENV === "preview";
  const address = hosted ? request.headers.get("x-vercel-forwarded-for")?.trim() : undefined;
  if (!address || address.includes("%")) return "unknown";
  switch (isIP(address)) {
    case 4:
      return address;
    case 6:
      return new URL(`http://[${address}]`).hostname.slice(1, -1);
    default:
      return "unknown";
  }
}

export function authHandlers(layout?: string) {
  return createAuthHandlers({
    accessErrorCode: "not_owner",
    afterSignIn: requireUserProfileWorkspace,
    allowPasswordSignIn: (request, email) => allowPasswordSignIn(clientAddress(request), email),
    callbackPath: appConfig.routes.authCallback,
    createClient,
    isAccessError: (error) => error instanceof ProfileAccessError,
    loginPath: withLayout(appConfig.routes.login, layout),
    successPath: withLayout(appConfig.routes.start, layout),
  });
}

export function invalidOrigin() {
  return Response.json({ error: "Invalid request origin." }, { status: 403 });
}

/** Handlers construct destinations from the validated app origin, never a forwarded host. */
export function authPost(
  request: Request,
  action: "google" | "signIn" | "signOut",
  layout?: string,
) {
  if (!sameOrigin(request)) return Promise.resolve(invalidOrigin());
  const url = new URL("/auth", env.MYDEVPORTFOLIO_ORIGIN);
  return authHandlers(layout)[action](new Request(url, request));
}
