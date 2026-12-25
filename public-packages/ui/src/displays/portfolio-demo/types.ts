import type { PortfolioTheme } from "../../theme/variables/portfolio-themes";

export type PortfolioDemoProject = {
  image: string;
  alt: string;
  title: string;
  note: string;
};

export type PortfolioDemoProps = {
  /** Address shown in the browser chrome. */
  address: string;
  /** The two sample projects on the portfolio side. */
  projects: readonly PortfolioDemoProject[];
  /** Toolbar label beside the Portfolio/CV tabs. */
  caption?: string;
  /** Show the built-in accent and theme swatches. Hide when a page supplies its own picker. */
  controls?: boolean;
  name?: string;
  defaultView?: "Portfolio" | "CV";
  themeOverride?: PortfolioTheme;
  anchorId?: string;
};
