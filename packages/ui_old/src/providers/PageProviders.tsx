import { StudioRequestProvider } from "@shared/runtime/studio";

import { SectionNavigator } from "../navigation/section-navigator";
import { ThemeProvider } from "../theme";
import { NotificationProvider } from "./NotificationProvider";
import type { PageProvidersOptions } from "./types";

export function PageProviders({
  accent,
  children,
  defaultBrand,
  defaultTheme,
  portfolioTheme,
  request,
}: PageProvidersOptions) {
  return (
    <ThemeProvider
      accent={accent}
      defaultBrand={defaultBrand}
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
