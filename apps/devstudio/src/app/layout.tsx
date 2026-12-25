import "../styles/globals.css";

import type { Metadata } from "next";
import localFont from "next/font/local";
import { headers } from "next/headers";
import { cache } from "react";

import { StudioCompanion } from "@internal/assistant/companion/ui";
import { urls } from "@internal/config";
import { getMessages } from "@internal/config/i18n";

import { AccountPreferences } from "@/features/account/components/AccountPreferences";
import { readAccountPreferences } from "@/features/account/services/account-preferences-data";
import { readAccountTheme } from "@/features/account/utils/account-theme";
import { readWorkspaceSnapshot } from "@/features/auth/services/get-auth";
import { getPublishedProfile } from "@/features/cv/services/get-published-profile";
import {
  getPublicProfile,
  getUsernameProfile,
} from "@/features/pageforge/portfolios/public/get-profile";
import { getPublicPageForgePresentation } from "@/features/pageforge/public-site/public-release";
import {
  customDomainsEnabled,
  isHostedPageForgeHost,
} from "@/features/pageforge/publishing/domain-routing";
import { getPagePresentation } from "@/features/site/services/get-presentation";
import {
  getProfileStructuredData,
  isPlatformPage,
  isPlatformPath,
  isStudioPath,
  platformMetadata,
} from "@/features/site/services/get-site";
import { getInterfaceLocale } from "@/i18n/get-interface-locale";

import { AppLayout } from "../components/page-shell";

const geistSans = localFont({
  src: "../fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "../fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

// Personal metadata belongs only to the published username route.
export const metadata: Metadata = platformMetadata;

// notFound() cannot run in the root layout. A missing profile becomes null here, and the page
// route that owns the URL decides whether to render a 404.
async function orNullIfNotFound<T>(load: () => Promise<T>): Promise<T | null> {
  try {
    return await load();
  } catch (error) {
    // Next 16 tags notFound() as "NEXT_HTTP_ERROR_FALLBACK;404"; older versions used "NEXT_NOT_FOUND".
    if (typeof error === "object" && error !== null && "digest" in error) {
      if (error.digest === "NEXT_HTTP_ERROR_FALLBACK;404" || error.digest === "NEXT_NOT_FOUND")
        return null;
    }
    throw error;
  }
}

const getActiveProfile = cache(async () => {
  const path = (await headers()).get("x-profile-path") ?? "/";
  const match = path.match(/^\/p\/([^/]+)(?:\/|$)/);
  if (match?.[1]) return orNullIfNotFound(() => getPublicProfile(match[1] as string));
  if (/^\/[^/]+\/edit$/.test(path)) {
    try {
      return await readWorkspaceSnapshot();
    } catch {
      /* The editor page handles authentication/setup failures. */
      return null;
    }
  }
  const username = path.match(/^\/([a-z0-9-]+)\/?$/)?.[1];
  if (username && !["admin", "reviews", "studio", "tr"].includes(username))
    return orNullIfNotFound(() => getUsernameProfile(username));
  return orNullIfNotFound(() => getPublishedProfile());
});

function isCustomDomain(authority: string | null) {
  if (!authority || !customDomainsEnabled()) return false;
  const hostname = URL.parse(`http://${authority}`)?.hostname.replace(/\.$/, "");
  return Boolean(hostname && !isHostedPageForgeHost(hostname));
}

export default async function RootLayout({
  children,
  footer,
  header,
}: {
  children: React.ReactNode;
  footer: React.ReactNode;
  header: React.ReactNode;
}) {
  const requestHeaders = await headers();
  const path = requestHeaders.get("x-profile-path") ?? "/";
  const customDomain = isCustomDomain(requestHeaders.get("host"));
  const pageForge = isPlatformPath(path) ? null : await getPublicPageForgePresentation(path);
  const platform = await isPlatformPage();
  const interfaceLocale =
    platform || path.endsWith("/edit") ? await getInterfaceLocale(path) : "en";
  const snapshot = platform || pageForge ? null : await getActiveProfile();
  const initialPreferences = await readAccountPreferences().catch(() => null);
  const showPublicCompanion =
    path === "/login" || path.endsWith("/access") || path.startsWith("/portfolios/examples/");
  const {
    profile,
    documentLanguage,
    appearance,
    defaultTheme,
    defaultMode,
    portfolioTheme,
    example,
  } = getPagePresentation(path, platform, snapshot, interfaceLocale);
  const publicPortfolio =
    !example &&
    !isStudioPath(path) &&
    !path.endsWith("/edit") &&
    snapshot?.isPublic &&
    snapshot.username;
  const structuredData = getProfileStructuredData(
    publicPortfolio ? profile : undefined,
    publicPortfolio ? urls.studio.portfolioUrl(snapshot.username as string) : undefined,
  );

  return (
    <AppLayout
      accountTheme={pageForge ? undefined : readAccountTheme(initialPreferences?.preferences)}
      appearance={appearance}
      bodyClassName={`${geistSans.variable} ${geistMono.variable} antialiased`}
      companion={showPublicCompanion && <StudioCompanion onLoginPage={path === "/login"} />}
      customDomain={customDomain}
      defaultMode={defaultMode}
      defaultTheme={defaultTheme}
      documentLanguage={pageForge?.documentLanguage ?? documentLanguage}
      footer={footer}
      header={header}
      locale={interfaceLocale}
      portfolioTheme={portfolioTheme}
      skipLabel={getMessages(interfaceLocale).home.homePage.skipToContent}
      structuredData={pageForge ? undefined : structuredData}
    >
      {!pageForge && <AccountPreferences initial={initialPreferences} />}
      {children}
    </AppLayout>
  );
}
