import "@shared/ui/home.css";

import type { ReactNode } from "react";

import { urls } from "@shared/config";
import { getMessages, type Locale } from "@shared/i18n";
import {
  HomeCTASection,
  HomeFAQSection,
  HomeFooter,
  HomeHeader,
  HomeHeroSection,
  HomeLibrarySection,
  HomePreviewThemeProvider,
  HomeStudioSection,
  HomeThemeSection,
  HomeWebsitesSection,
  type PageAction,
} from "@shared/ui/home-section";
import { SkipLink } from "@shared/ui/navigation";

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
  saveLocaleAction?: (locale: Locale) => Promise<unknown>;
}) {
  const { homePage } = getMessages(locale).home;
  return (
    <div className="home-page">
      <SkipLink href="#home-content">{homePage.skipToContent}</SkipLink>
      <HomeHeader
        accountMenu={accountMenu}
        action={action}
        createHref={createHref}
        locale={locale}
        saveLocale={saveLocaleAction}
      />
      <main id="home-content">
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
        <HomePreviewThemeProvider>
          <HomeThemeSection locale={locale} />
          <HomeLibrarySection action={action} locale={locale} />
        </HomePreviewThemeProvider>
        <HomeFAQSection locale={locale} />
        <HomeCTASection action={action} createHref={createHref} locale={locale} />
      </main>
      <HomeFooter action={action} createHref={createHref} locale={locale} />
    </div>
  );
}
