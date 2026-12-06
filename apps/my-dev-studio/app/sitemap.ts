import type { MetadataRoute } from "next";

import { urls } from "@shared/config";
import { listPublishedPortfolioLinks } from "@shared/lib/published-profile";
import { listPageForgePublicPaths } from "@shared/lib/repositories/pageforge-releases";

import { isPageForgeEnabled } from "@/services/pageforge/builder-access";
import { publicSitePath } from "@/services/pageforge/builder-paths";
// No build-time database snapshot or stale entries after unpublishing.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [profiles, sites] = await Promise.all([
    listPublishedPortfolioLinks(),
    isPageForgeEnabled() ? listPageForgePublicPaths() : [],
  ]);
  return [
    { url: urls.studio.siteUrl().toString() },
    { url: new URL("/auth/privacy", urls.studio.siteUrl()).href },
    { url: new URL("/auth/terms", urls.studio.siteUrl()).href },
    ...sites.map(({ handle, path }) => ({
      url: new URL(publicSitePath(handle, path), urls.studio.siteUrl()).href,
    })),
    ...profiles.map(({ username, updatedAt }) => ({
      url: urls.studio.portfolioUrl(username),
      ...(updatedAt ? { lastModified: updatedAt } : {}),
    })),
  ];
}
