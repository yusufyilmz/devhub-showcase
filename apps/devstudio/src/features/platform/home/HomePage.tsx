import type { ReactNode } from "react";

import { urls } from "@internal/config";
import type { Locale } from "@internal/config/i18n";
import type { PageAction } from "@internal/types";
import { PlatformLayout } from "@mystudio/ui/platform-layout";
import { PreviewThemeProvider } from "@mystudio/ui/preview-theme";

import type { LocaleSaveState } from "@/features/account/services/save-account-locale";
import { platformLayoutLabels } from "@/i18n/layout-labels";
import { PageLanguage } from "@/i18n/PageLanguage";

import { HomeCTASection } from "./sections/HomeCTASection";
import { HomeFAQSection } from "./sections/HomeFAQSection";
import { HomeHeroSection } from "./sections/HomeHeroSection";
import { HomeLibrarySection } from "./sections/HomeLibrarySection";
import { HomeStudioSection } from "./sections/HomeStudioSection";
import { HomeThemeSection } from "./sections/HomeThemeSection";
import { HomeWebsitesSection } from "./sections/HomeWebsitesSection";

export const portfolioExampleHref = "/portfolios/examples/maya-chen";

/** Matching PageForge starter for each sample site; blog has no starter yet. */
const starterIds = {
  restaurant: "restaurant-menu",
  services: "service-event",
  shop: "showroom",
} as const;

function templateHref(starter?: string) {
  return starter ? `/studio/sites/templates?starter=${starter}` : "/studio/sites/templates";
}

/** The V12 homepage: every region reuses the established homepage compositions. */
export function HomePage({
  accountMenu,
  action,
  chatLauncher,
  createHref,
  locale = "en",
  saveLocaleAction,
}: {
  accountMenu?: ReactNode;
  action: PageAction;
  chatLauncher?: ReactNode;
  /** PageForge creation route; omitted when PageForge is unavailable. */
  createHref?: string;
  locale?: Locale;
  saveLocaleAction?: (locale: Locale) => Promise<LocaleSaveState>;
}) {
  // Keep the footer controls clear of the floating assistant at its default dock.
  return (
    <PlatformLayout
      accountMenu={accountMenu}
      // Sections below the first are rendered only as they near the viewport.
      className="[--footer-control-inset:clamp(0px,760px-50vw,9rem)] max-md:pb-20 [&>main]:overflow-x-clip [&>main>section:not(:first-child)]:[contain-intrinsic-size:auto_720px] [&>main>section:not(:first-child)]:[content-visibility:auto]"
      contentId="home-content"
      createHref={createHref}
      footerLanguage={<PageLanguage homePage locale={locale} saveLocaleAction={saveLocaleAction} />}
      headerLanguage={
        <PageLanguage compact homePage locale={locale} saveLocaleAction={saveLocaleAction} />
      }
      {...platformLayoutLabels(locale, action)}
    >
      <HomeHeroSection action={action} createHref={createHref} locale={locale} />
      <HomeWebsitesSection
        hrefs={{
          portfolio: portfolioExampleHref,
          ...(createHref && {
            blog: templateHref(),
            restaurant: templateHref(starterIds.restaurant),
            services: templateHref(starterIds.services),
            shop: templateHref(starterIds.shop),
          }),
        }}
        locale={locale}
      />
      {chatLauncher}
      <HomeStudioSection
        hrefs={{
          fitness: urls.base.fitnessPublic,
          pageforge: createHref,
          portfolio: portfolioExampleHref,
          sections: "#section-library",
          studio: action.href,
          themes: "#themes",
        }}
        locale={locale}
      />
      <PreviewThemeProvider>
        <HomeThemeSection locale={locale} />
        <HomeLibrarySection action={action} locale={locale} />
      </PreviewThemeProvider>
      <HomeFAQSection locale={locale} />
      <HomeCTASection action={action} createHref={createHref} locale={locale} />
    </PlatformLayout>
  );
}
