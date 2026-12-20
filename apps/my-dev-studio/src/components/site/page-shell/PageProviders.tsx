"use client";
import type { ReactNode } from "react";

import { NotificationProvider, useNotification } from "@shared/runtime/notifications";
import { StudioRequestProvider } from "@shared/runtime/studio";
import { ThemeProvider, type ThemeProviderOptions } from "@shared/runtime/user";
import { NotificationViewport } from "@shared/ui/toast";

import type { PageShellOptions } from "./types";
import { UiPreferences } from "./UiPreferences";

export function StudioNotifications() {
  const { notification, close } = useNotification();
  return <NotificationViewport notification={notification} onDismiss={close} />;
}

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
