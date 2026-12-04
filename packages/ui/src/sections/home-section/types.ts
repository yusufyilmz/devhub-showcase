import type { CSSProperties, ReactNode } from "react";

import type { Locale } from "@shared/i18n";

export type HomeCTASectionOptions = { action: PageAction; locale?: Locale };

export type HomeFooterOptions = { action: PageAction; locale?: Locale };

export type HomeHeaderOptions = {
  action: PageAction;
  accountMenu?: ReactNode;
  locale?: Locale;
  saveLocale?: (locale: Locale) => Promise<unknown> | undefined;
};

export type HomeHeroSectionOptions = {
  action: PageAction;
  exampleHref: string | null;
  locale?: Locale;
};

export type HomeLibrarySectionOptions = { action: PageAction; locale?: Locale };

export type HomePricingSectionOptions = {
  action: PageAction;
  children?: React.ReactNode;
  locale?: Locale;
};

export type PageAction = { href: string; label: string; signedIn: boolean };

export type PortfolioPreviewInlineStyle1Values = [CSSProperties["backgroundColor"]];
