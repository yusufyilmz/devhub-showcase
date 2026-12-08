import type { ReactNode } from "react";

import type { ChatIdentity } from "@shared/runtime/chat";
import type { StudioRequest } from "@shared/runtime/studio";
import type { PortfolioTheme } from "@shared/types";

import type { PageAppearance } from "../layout/page-shell/page-theme";
import type { Brand } from "../theme/types";

export type StudioRequestProviderOptions = {
  children: ReactNode;
  request?: StudioRequest;
};

export type PageProvidersOptions = {
  accent: PageAppearance["accent"];
  children: ReactNode;
  defaultBrand?: Brand | null;
  defaultTheme: PageAppearance["defaultTheme"];
  portfolioTheme?: PortfolioTheme;
  request?: StudioRequest;
};

export type PortfolioChatScopeOptions = {
  identity: ChatIdentity;
  children: ReactNode;
};

export type PortfolioChatProviderOptions = { identity: ChatIdentity; children: ReactNode };
export interface NotificationProviderProps {
  children: React.ReactNode;
}
