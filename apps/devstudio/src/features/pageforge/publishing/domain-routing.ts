import { domainToASCII } from "node:url";

import { urls } from "@internal/config";
import { readPageForgeDomainRoute } from "@internal/lib/services/pageforge-domains";

import { env } from "@/env";

import { publicSitePath } from "../routes";

export function customDomainsEnabled() {
  return env.PAGEFORGE_BUILDER === "true" && env.PAGEFORGE_CUSTOM_DOMAINS === "true";
}

function hostedNames() {
  return new Set([
    new URL(urls.studio.siteUrl()).hostname,
    process.env.VERCEL_URL,
    process.env.VERCEL_BRANCH_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    "localhost",
    "127.0.0.1",
    "[::1]",
  ]);
}

export function normalizePageForgeHostname(value: string) {
  const raw = value.trim().toLowerCase().replace(/\.$/, "");
  if (raw.length > 253 || /[\s:/@%#?\\]/.test(raw)) return null;
  const hostname = domainToASCII(raw);
  if (!/^([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]{1,62}$/.test(hostname)) return null;
  if (
    hostname.length > 253 ||
    /(^|\.)(localhost|local|internal|invalid|test|example|onion|vercel\.app)$/.test(hostname)
  )
    return null;
  return hostedNames().has(hostname) ? null : hostname;
}

export function isHostedPageForgeHost(hostname: string) {
  return hostname.endsWith(".vercel.app") || hostedNames().has(hostname);
}

export async function readPageForgeCustomHost(hostname: string) {
  const normalized = normalizePageForgeHostname(hostname);
  return normalized && readPageForgeDomainRoute({ hostname: normalized }).catch(() => null);
}

export async function getPageForgeCustomOrigin(handle: string) {
  if (!customDomainsEnabled()) return undefined;
  const domain = await readPageForgeDomainRoute({ handle }).catch(() => null);
  if (!domain?.active || domain.handle !== handle) return undefined;
  const hostname = normalizePageForgeHostname(domain.hostname);
  return hostname ? `https://${hostname}` : undefined;
}

export function pageForgePublicUrl(handle: string, path: string, origin?: string) {
  return origin
    ? new URL(path ? `/${path}` : "/", origin).href
    : new URL(publicSitePath(handle, path), urls.studio.siteUrl()).href;
}

export function customPageForgeResource(path: string, handle: string) {
  return (
    path === `/api/pageforge/report/${handle}` || path.startsWith(`/api/pageforge/media/${handle}/`)
  );
}

export function customPageForgePath(path: string) {
  return (
    path === "/" || /^\/[a-z0-9]+(?:-[a-z0-9]+)*(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)?\/?$/i.test(path)
  );
}
