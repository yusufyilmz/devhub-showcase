"use client";

import type { ReactNode } from "react";

import { accountPreferenceSession, companionStorage } from "@internal/assistant/companion";
import { getMessages, type Locale } from "@internal/config/i18n";
import { LocaleProvider, useLocale } from "@internal/config/i18n/react";
import { CompanionLayoutContext, type CompanionLayoutStorage } from "@mystudio/ui/agent-companion";
import { AppearanceConfigProvider } from "@mystudio/ui/appearance";
import { ThemeProvider, type ThemeProviderProps } from "@mystudio/ui/theme/provider";
import { ToastProvider, ToastViewport, useNotification } from "@mystudio/ui/toast";

import { themeStore } from "@/features/account/theme-store";

import { StudioRequestProvider } from "./StudioRequestProvider";
import type { PageShellOptions } from "./types";

type PageProvidersOptions = Pick<
  ThemeProviderProps,
  "accent" | "children" | "defaultMode" | "defaultTheme" | "portfolioTheme"
> & {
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
  const activeLocale = locale ?? inheritedLocale;
  return (
    <LocaleProvider locale={activeLocale}>
      <ThemeProvider
        accent={accent}
        defaultMode={defaultMode}
        defaultPointerEffects
        defaultTheme={defaultTheme}
        portfolioTheme={portfolioTheme}
        store={themeStore}
      >
        <CompanionLayoutContext.Provider value={layouts}>
          <AppearanceConfigProvider labels={getMessages(activeLocale).appearance}>
            <ToastProvider>
              <StudioRequestProvider request={request}>
                {children}
                {navigation}
                <StudioNotifications />
              </StudioRequestProvider>
            </ToastProvider>
          </AppearanceConfigProvider>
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
  return <ToastViewport notification={notification} onDismiss={close} />;
}
