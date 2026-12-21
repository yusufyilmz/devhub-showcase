import { type NextRequest, NextResponse } from "next/server";

import { urls } from "@internal/config";
import { updateSession } from "@mydevstudio/services/auth/middleware";

import {
  customDomainsEnabled,
  customPageForgePath,
  customPageForgeResource,
  isHostedPageForgeHost,
  readPageForgeCustomHost,
} from "@/features/pageforge/publishing/domain-routing";

import { env } from "./env";
import { publicSitePath } from "./features/pageforge/routes";

async function customHost(request: NextRequest, hostname: string) {
  const domain = await readPageForgeCustomHost(hostname);
  const path = request.nextUrl.pathname;
  if (!domain) return new NextResponse(null, { status: 404 });
  if (domain.active && customPageForgeResource(path, domain.handle)) return NextResponse.next();
  if (!customPageForgePath(path) || (request.method !== "GET" && request.method !== "HEAD"))
    return new NextResponse(null, { status: 404 });

  const hostedPath = publicSitePath(domain.handle, path.slice(1).replace(/\/$/, ""));
  if (!domain.active) {
    const fallback = new URL(hostedPath, urls.studio.siteUrl());
    fallback.search = request.nextUrl.search;
    return NextResponse.redirect(fallback, 307);
  }
  const target = request.nextUrl.clone();
  target.pathname = hostedPath;
  const headers = new Headers(request.headers);
  headers.set("x-profile-path", hostedPath);
  return NextResponse.rewrite(target, { request: { headers } });
}

export async function proxy(request: NextRequest): Promise<NextResponse> {
  if (customDomainsEnabled()) {
    const authority = request.headers.get("host") ?? request.nextUrl.host;
    if (!/^(?:[a-z0-9.-]+|\[[a-f0-9:.]+\])(?::[0-9]{1,5})?$/i.test(authority))
      return new NextResponse(null, { status: 400 });
    const hostname = URL.parse(`http://${authority}`)?.hostname.replace(/\.$/, "");
    if (!hostname) return new NextResponse(null, { status: 400 });
    if (!isHostedPageForgeHost(hostname)) return customHost(request, hostname);
  }
  // Always overwrite incoming values; only the actual URL selects a profile.
  request.headers.set("x-profile-path", request.nextUrl.pathname);
  return updateSession(request, env);
}

export const config = {
  matcher: [
    /* Match application routes. Static assets can be shared across site hostnames. */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
