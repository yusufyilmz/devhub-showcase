import type { Metadata } from "next";
import { headers } from "next/headers";
import { cache } from "react";

import { urls } from "@internal/config";
import { getMessages, type Locale } from "@internal/config/i18n";
import type { PortfolioProfile } from "@internal/types";
import { createPageMetadata, createSiteSchema } from "@mystudio/ui/seo";

import { appConfig } from "@/config/index";
import { createProfileStructuredData } from "@/features/pageforge/portfolios/public/profile-structured-data";

import { isPlatformPath } from "../utils/site-paths";

export const platformSeo = {
  description:
    "Create a portfolio that feels like you. Share your projects, tell your story, and download a CV from the same information.",
  imagePath: "/share.png",
  name: appConfig.brand.name,
  shareSubtitle: "Build a portfolio, tell your story, and download your CV.",
  shareTitle: "A home for your work",
  url: urls.studio.siteUrl().toString(),
};

export const platformDescription = platformSeo.description;

export const homeLanguageUrls = {
  en: platformSeo.url,
  tr: new URL("/tr", platformSeo.url).href,
};

/** `/` and `/tr` are the two languages of one page, so each names itself and the other. */
export function createHomeMetadata(locale: Locale): Metadata {
  const turkish = locale === "tr" ? getMessages(locale).home.homeHeroSection : undefined;
  const title = `${platformSeo.name} | ${turkish?.createWebsite ?? platformSeo.shareTitle}`;
  return {
    ...createPageMetadata({
      canonical: homeLanguageUrls[locale],
      description: turkish?.description ?? platformDescription,
      icons: { icon: "/studio-icon.svg" },
      image: { alt: title, url: new URL(platformSeo.imagePath, platformSeo.url).href },
      keywords: ["portfolio", "portfolio builder", "developer portfolio", "CV", platformSeo.name],
      languages: { ...homeLanguageUrls, "x-default": homeLanguageUrls.en },
      locale: locale === "tr" ? "tr_TR" : "en_US",
      siteName: platformSeo.name,
      title,
    }),
    metadataBase: platformSeo.url,
  };
}

// Pages inherit the root layout's metadata, so it must not claim the homepage as their URL.
const { alternates: _alternates, openGraph, ...inherited } = createHomeMetadata("en");

export const platformMetadata: Metadata = {
  ...inherited,
  openGraph: { ...openGraph, url: undefined },
};

export const platformStructuredData = createSiteSchema({
  description: platformDescription,
  name: platformSeo.name,
  publisher: { logo: new URL("/studio-icon.svg", platformSeo.url).href },
  url: platformSeo.url,
});
export { isPlatformPath, isStudioPath } from "../utils/site-paths";

export const isPlatformPage = cache(async () => {
  const path = (await headers()).get("x-profile-path") ?? "/";
  return isPlatformPath(path);
});

export const getProfileStructuredData = (profile?: PortfolioProfile, canonicalUrl?: string) =>
  profile ? createProfileStructuredData(profile, canonicalUrl) : platformStructuredData;
