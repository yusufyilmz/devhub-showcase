import type { CSSProperties, ReactNode } from "react";

import type { ThemeMode, ThemeOverrides } from "@internal/runtime/storage";
import type { StudioRequest } from "@internal/runtime/studio";
import type { PortfolioProfile, PortfolioTheme } from "@internal/types";
import type { AppearanceValue } from "@mydevstudio/ui/theme/appearance";

type InterfaceTheme = AppearanceValue<"theme">;

export type EmbeddedDocumentOptions = {
  appearance: PageAppearance;
  bodyClassName?: string;
  children: ReactNode;
  defaultTheme?: InterfaceTheme;
  defaultMode?: ThemeMode;
  documentLanguage: string;
  navigation?: ReactNode;
  portfolioTheme?: PortfolioTheme;
  themeStyle?: CSSProperties;
  request?: StudioRequest;
};

export type PageShellOptions = {
  accountTheme?: ThemeOverrides;
  appearance: PageAppearance;
  bodyClassName?: string;
  children: ReactNode;
  defaultTheme?: InterfaceTheme;
  defaultMode?: ThemeMode;
  documentLanguage: string;
  /** Storybook and other hosts that already own `html` and `body`. */
  embed?: boolean;
  /** Optional page-wide section navigation supplied by the host. */
  navigation?: ReactNode;
  portfolioTheme?: PortfolioTheme;
  structuredData?: unknown;
  request?: StudioRequest;
};

export type PageAppearance = NonNullable<PortfolioProfile["appearance"]>;
