import type { PortfolioAccentId, PortfolioTheme } from "../../theme/variables/portfolio-themes";

export type SiteMockupKind = "blog" | "portfolio" | "restaurant" | "services" | "shop";

export type SiteMockupData = {
  kind: SiteMockupKind;
  url: string;
  name: string;
  nav: readonly string[];
  intro: string;
  headline: string;
  items: readonly { name: string; meta: string }[];
  /** Image sources. Shop and portfolio use one per item; the others use the first. */
  images: readonly string[];
  theme: PortfolioTheme;
  accent: PortfolioAccentId;
};

/** `card` sits in a grid, `featured` leads a carousel and `large` fills a dialog. */
export type SiteMockupSize = "card" | "featured" | "large";

export type SiteMockupProps = {
  site: SiteMockupData;
  size?: SiteMockupSize;
  className?: string;
};
