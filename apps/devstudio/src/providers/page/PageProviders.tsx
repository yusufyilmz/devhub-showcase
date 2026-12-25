"use client";

import { accountPreferenceSession, companionStorage } from "@internal/assistant/companion";
import { getMessages, type Locale } from "@internal/config/i18n";
import { LocaleProvider, useLocale } from "@internal/config/i18n/react";
import type { CompanionLayoutStorage } from "@mystudio/ui/agent-companion";
import { PageProviders as SharedPageProviders } from "@mystudio/ui/page-shell";
import type { ThemeProviderProps } from "@mystudio/ui/theme/providers";

import { themeStore } from "@/stores/theme-store";

import type { PageShellOptions } from "../../components/layout/types";
import { RequestProvider } from "../requests/RequestProvider";

type PageProvidersOptions = Pick<
  ThemeProviderProps,
  "accent" | "children" | "defaultMode" | "defaultTheme" | "portfolioTheme"
> & {
  locale?: Locale;
  request?: PageShellOptions["request"];
};

export function PageProviders({
  accent,
  children,
  defaultTheme,
  defaultMode,
  locale,
  portfolioTheme,
  request,
}: PageProvidersOptions) {
  const inheritedLocale = useLocale();
  const activeLocale = locale ?? inheritedLocale;
  return (
    <LocaleProvider locale={activeLocale}>
      <SharedPageProviders
        accent={accent}
        appearanceLabels={getMessages(activeLocale).appearance}
        companionLayout={layouts}
        defaultMode={defaultMode}
        defaultPointerEffects
        defaultTheme={defaultTheme}
        portfolioTheme={portfolioTheme}
        store={themeStore}
      >
        <RequestProvider request={request}>{children}</RequestProvider>
      </SharedPageProviders>
    </LocaleProvider>
  );
}

const layouts: CompanionLayoutStorage = {
  readLayout: companionStorage.readLayout,
  subscribe: accountPreferenceSession.subscribe,
  writeLayout: companionStorage.writeLayout,
};
