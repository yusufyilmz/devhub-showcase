import type { NextRequest } from "next/server";

import { isLocale } from "@internal/config/i18n";

import { appConfig } from "./config";
import { updateSession } from "./lib/auth/session";

export async function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const locale = pathname === "/tr" ? "tr" : searchParams.get("lang");
  const prefetch =
    request.headers.has("next-router-prefetch") || request.headers.get("purpose") === "prefetch";
  const persist = request.method === "GET" && !prefetch && isLocale(locale);
  if (persist) request.cookies.set(appConfig.cookies.locale.name, locale);
  const response = await updateSession(request);
  if (persist)
    response.cookies.set(appConfig.cookies.locale.name, locale, {
      maxAge: appConfig.cookies.locale.maxAge,
      path: "/",
      sameSite: "lax",
      secure: request.nextUrl.protocol === "https:",
    });
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|svg|jpg|webp|woff2?)$).*)"],
};
