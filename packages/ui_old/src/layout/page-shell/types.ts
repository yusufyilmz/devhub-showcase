import type { CSSProperties, ReactNode } from "react";

import type { ThemeOverrides } from "@shared/runtime/storage";
import type { StudioRequest } from "@shared/runtime/studio";
import type { PortfolioProfile, PortfolioTheme } from "@shared/types";

import type { Brand, ThemeMode } from "../../theme/types";

export type EmbeddedDocumentOptions = {
  appearance: PageAppearance;
  bodyClassName?: string;
  children: ReactNode;
  defaultBrand?: Brand;
  defaultTheme?: ThemeMode;
  documentLanguage: string;
  portfolioTheme?: PortfolioTheme;
  themeStyle?: CSSProperties;
  request?: StudioRequest;
};

export type PageShellOptions = {
  accountTheme?: ThemeOverrides;
  appearance: PageAppearance;
  bodyClassName?: string;
  children: ReactNode;
  defaultBrand?: Brand;
  defaultTheme?: ThemeMode;
  documentLanguage: string;
  /** Storybook and other hosts that already own `html` and `body`. */
  embed?: boolean;
  portfolioTheme?: PortfolioTheme;
  structuredData?: unknown;
  request?: StudioRequest;
};

export type PageAppearance = NonNullable<PortfolioProfile["appearance"]>;
