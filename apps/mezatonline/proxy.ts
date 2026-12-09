import { type NextRequest, NextResponse } from "next/server";

import { refreshSession } from "@shared/mezatonline-lib/db/proxy";

import { defaultLocale, isLocale, localeCookie, negotiateLocale } from "@mezatonline/i18n";

const staticPrefix = /^\/(_next|favicon\.ico)/;
const assetPattern = /\.[a-z0-9]+$/i;

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (staticPrefix.test(pathname) || assetPattern.test(pathname)) {
    return refreshSession(request);
  }

  const segment = pathname.split("/")[1] ?? "";
  if (!isLocale(segment)) {
    const locale = negotiateLocale(
      request.headers.get("accept-language"),
      request.cookies.get(localeCookie)?.value,
    );
    const url = request.nextUrl.clone();
    url.pathname = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
    const redirect = NextResponse.redirect(url);
    redirect.cookies.set(localeCookie, locale, {
      maxAge: 60 * 60 * 24 * 365,
      path: "/",
      sameSite: "lax",
    });
    return redirect;
  }

  const response = await refreshSession(request);
  response.cookies.set(localeCookie, segment, {
    maxAge: 60 * 60 * 24 * 365,
    path: "/",
    sameSite: "lax",
  });
  if (segment === defaultLocale && pathname === `/${defaultLocale}`) {
    // Keep explicit default locale URLs; no extra redirect.
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"],
};
