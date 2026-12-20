import type { ReactNode } from "react";

import type { FooterLabels, FooterProps } from "../../layout/footer";

export type PortfolioLink = { href: string; label: string };

export type PortfolioChromeProps = {
  profile: NonNullable<FooterProps["profile"]>;
  links: readonly PortfolioLink[];
  labels: FooterLabels & { menu: string; sections: string };
  contentClassName?: string;
};

export type PortfolioHeaderProps = Pick<
  PortfolioChromeProps,
  "links" | "labels" | "contentClassName"
> & {
  actions?: ReactNode;
  brand: ReactNode;
  cta?: PortfolioLink;
};

export type PortfolioFooterProps = PortfolioChromeProps & {
  platform?: ReactNode;
  className?: string;
};
