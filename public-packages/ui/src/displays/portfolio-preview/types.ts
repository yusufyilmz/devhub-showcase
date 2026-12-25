import type { ReactNode } from "react";

import type { PortfolioTheme } from "../../theme/variables/portfolio-themes";

export type PortfolioPreviewProject = {
  image: string;
  alt: string;
  title: string;
  note: string;
};

export type PortfolioPreviewProps = {
  /** Address shown in the browser chrome. */
  address: string;
  /** The two sample projects on the portfolio side. */
  projects: readonly PortfolioPreviewProject[];
  /** Toolbar label beside the Portfolio/CV tabs. */
  caption?: string;
  /** Show the built-in accent and theme swatches. Hide when a page supplies its own picker. */
  controls?: boolean;
  name?: string;
  defaultView?: "Portfolio" | "CV";
  themeOverride?: PortfolioTheme;
  anchorId?: string;
};

export type ResponsivePortfolioPreviewProps = {
  children: ReactNode;
  arrange?: { active: boolean; disabled?: boolean; onToggle: () => void; saveAction?: ReactNode };
  initiallyOpen?: boolean;
  openRequest?: number;
  isMobile?: boolean;
  appearance?: {
    theme?: string;
    accent?: string;
    defaultTheme?: "light" | "dark" | "system";
    variables?: Readonly<Record<string, string>>;
  };
};
