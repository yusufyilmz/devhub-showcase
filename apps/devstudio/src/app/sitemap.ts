import type { MetadataRoute } from "next";

import { urls } from "@internal/config";
import { listPageForgePublicPaths } from "@internal/lib/services/pageforge-releases";
import { listPublishedPortfolioLinks } from "@internal/lib/services/published-profile";

import { isPageForgeEnabled } from "@/features/pageforge/access/builder-access";
import { publicSitePath } from "@/features/pageforge/routes";
import { homeLanguageUrls } from "@/features/site/services/get-site";

// No build-time database snapshot or stale entries after unpublishing.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [profiles, sites] = await Promise.all([
    listPublishedPortfolioLinks(),
    isPageForgeEnabled() ? listPageForgePublicPaths() : [],
  ]);
  return [
    ...Object.values(homeLanguageUrls).map((url) => ({
      alternates: { languages: homeLanguageUrls },
      url,
    })),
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
