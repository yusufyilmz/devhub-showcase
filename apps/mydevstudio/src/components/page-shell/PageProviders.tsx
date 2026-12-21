"use client";

import type { ReactNode } from "react";

import { NotificationProvider } from "@internal/runtime/notifications";
import { StudioRequestProvider } from "@internal/runtime/studio";
import { ThemeProvider, type ThemeProviderOptions } from "@internal/runtime/user";

import { StudioNotifications } from "../notifications";
import { UiPreferences } from "../ui-preferences";
import type { PageShellOptions } from "./types";

type PageProvidersOptions = ThemeProviderOptions & {
  navigation?: ReactNode;
  request?: PageShellOptions["request"];
};

export function PageProviders({
  accent,
  children,
  defaultTheme,
  defaultMode,
  navigation,
  portfolioTheme,
  request,
}: PageProvidersOptions) {
  return (
    <ThemeProvider
      accent={accent}
      defaultMode={defaultMode}
      defaultTheme={defaultTheme}
      portfolioTheme={portfolioTheme}
    >
      <UiPreferences>
        <NotificationProvider>
          <StudioRequestProvider request={request}>
            {children}
            {navigation}
            <StudioNotifications />
          </StudioRequestProvider>
        </NotificationProvider>
      </UiPreferences>
    </ThemeProvider>
  );
}
