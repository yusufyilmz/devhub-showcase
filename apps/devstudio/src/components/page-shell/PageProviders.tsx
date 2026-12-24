"use client";

import type { ReactNode } from "react";

import { companionStorage } from "@internal/assistant/companion";
import type { Locale } from "@internal/config/i18n";
import { LocaleProvider, useLocale } from "@internal/config/i18n/react";
import { accountPreferenceSession } from "@internal/runtime/storage";
import { StudioRequestProvider } from "@internal/runtime/studio";
import { ThemeProvider, type ThemeProviderOptions } from "@internal/runtime/theme/provider";
import { CompanionLayoutContext, type CompanionLayoutStorage } from "@mystudio/ui/agent-companion";
import { NotificationProvider, NotificationViewport, useNotification } from "@mystudio/ui/toast";

import type { PageShellOptions } from "./types";

type PageProvidersOptions = ThemeProviderOptions & {
  locale?: Locale;
  navigation?: ReactNode;
  request?: PageShellOptions["request"];
};

export function PageProviders({
  accent,
  children,
  defaultTheme,
  defaultMode,
  locale,
  navigation,
  portfolioTheme,
  request,
}: PageProvidersOptions) {
  const inheritedLocale = useLocale();
  return (
    <LocaleProvider locale={locale ?? inheritedLocale}>
      <ThemeProvider
        accent={accent}
        defaultMode={defaultMode}
        defaultTheme={defaultTheme}
        portfolioTheme={portfolioTheme}
      >
        <CompanionLayoutContext.Provider value={layouts}>
          <NotificationProvider>
            <StudioRequestProvider request={request}>
              {children}
              {navigation}
              <StudioNotifications />
            </StudioRequestProvider>
          </NotificationProvider>
        </CompanionLayoutContext.Provider>
      </ThemeProvider>
    </LocaleProvider>
  );
}

const layouts: CompanionLayoutStorage = {
  readLayout: companionStorage.readLayout,
  subscribe: accountPreferenceSession.subscribe,
  writeLayout: companionStorage.writeLayout,
};

function StudioNotifications() {
  const { notification, close } = useNotification();
  return <NotificationViewport notification={notification} onDismiss={close} />;
}
