import type { ReactNode } from "react";

import type { Locale } from "@internal/config/i18n";
import type { StudioRequest } from "@internal/runtime/studio";
import type { ThemeMode } from "@internal/runtime/theme";
import type { PortfolioProfile, PortfolioTheme } from "@internal/types";
import type { AppearanceValue } from "@mystudio/ui/theme/appearance";
import type { ThemeOverrides } from "@mystudio/ui/theme/document";

type InterfaceTheme = AppearanceValue<"theme">;

export type PageShellOptions = {
  accountTheme?: ThemeOverrides;
  appearance: PageAppearance;
  bodyClassName?: string;
  children: ReactNode;
  customDomain?: boolean;
  defaultTheme?: InterfaceTheme;
  defaultMode?: ThemeMode;
  documentLanguage: string;
  /** Storybook and other hosts that already own `html` and `body`. */
  embed?: boolean;
  /** App interface locale, independent of the document language. */
  locale?: Locale;
  /** Optional page-wide section navigation supplied by the host. */
  navigation?: ReactNode;
  portfolioTheme?: PortfolioTheme;
  structuredData?: unknown;
  request?: StudioRequest;
};

export type PageAppearance = NonNullable<PortfolioProfile["appearance"]>;
