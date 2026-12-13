import { StudioRequestProvider } from "@shared/runtime/studio";

import { SectionNavigator } from "../navigation/section-navigator";
import { ThemeProvider } from "../theme";
import { NotificationProvider } from "./NotificationProvider";
import type { PageProvidersOptions } from "./types";

export function PageProviders({
  accent,
  children,
  defaultTheme,
  defaultMode,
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
          <SectionNavigator />
        </StudioRequestProvider>
      </NotificationProvider>
    </ThemeProvider>
  );
}
