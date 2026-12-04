import "@shared/ui/home.css";

import type { ReactNode } from "react";

import { getMessages, type Locale } from "@shared/i18n";
import {
  HomeCapabilitiesSection,
  HomeCTASection,
  HomeFAQSection,
  HomeFeaturesSection,
  HomeFooter,
  HomeHeader,
  HomeHeroSection,
  HomeLibrarySection,
  HomeOptionsSection,
  HomePricingSection,
  type PageAction,
} from "@shared/ui/home-section";
import { SkipLink } from "@shared/ui/navigation";

import { saveAccountLocaleAction } from "@/services/account/save-account-locale";

export function HomePage({
  accountMenu,
  action,
  exampleHref,
  examples,
  planDetails,
  chatLauncher,
  locale = "en",
}: {
  accountMenu?: ReactNode;
  action: PageAction;
  exampleHref: string | null;
  examples: ReactNode;
  planDetails: ReactNode;
  chatLauncher?: ReactNode;
  locale?: Locale;
}) {
  const { homePage } = getMessages(locale).home;
  return (
    <div className="home-page">
      <SkipLink href="#home-content">{homePage.skipToContent}</SkipLink>
      <HomeHeader
        accountMenu={accountMenu}
        action={action}
        locale={locale}
        saveLocale={action.signedIn ? saveAccountLocaleAction : undefined}
      />
      <main id="home-content">
        <HomeHeroSection action={action} exampleHref={exampleHref} locale={locale} />
        <HomeCapabilitiesSection locale={locale} />
        {chatLauncher}
        {examples}
        <HomeFeaturesSection locale={locale} />
        <HomeOptionsSection locale={locale} />
        <HomePricingSection action={action} locale={locale}>
          {planDetails}
        </HomePricingSection>
        <HomeLibrarySection action={action} locale={locale} />
        <HomeFAQSection locale={locale} />
        <HomeCTASection action={action} locale={locale} />
      </main>
      <HomeFooter action={action} locale={locale} />
    </div>
  );
}
