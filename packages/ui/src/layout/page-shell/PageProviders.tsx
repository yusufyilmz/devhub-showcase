import type { ReactNode } from "react";

import { NotificationProvider } from "@shared/runtime/notifications";
import { StudioRequestProvider } from "@shared/runtime/studio";
import { ThemeProvider, type ThemeProviderOptions } from "@shared/runtime/user";

import { NotificationViewport } from "../../feedback/toast";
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
      <NotificationProvider>
        <StudioRequestProvider request={request}>
          {children}
          {navigation}
          <NotificationViewport />
        </StudioRequestProvider>
      </NotificationProvider>
    </ThemeProvider>
  );
}
