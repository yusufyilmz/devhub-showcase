import type { ReactNode } from "react";

import type { StudioRequest } from "@shared/runtime/studio";
import type { PortfolioTheme } from "@shared/types";

import type { PageAppearance } from "../layout/page-shell/page-theme";
import type { InterfaceTheme } from "../theme/types";

export type PageProvidersOptions = {
  accent: PageAppearance["accent"];
  children: ReactNode;
  defaultTheme?: InterfaceTheme | null;
  defaultMode: PageAppearance["defaultTheme"];
  portfolioTheme?: PortfolioTheme;
  request?: StudioRequest;
};

export interface NotificationProviderProps {
  children: React.ReactNode;
}
