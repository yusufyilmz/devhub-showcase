import type { ReactNode } from "react";

import type { PortfolioProfile } from "@internal/types";

export type FooterLink = { id?: string; href: string; label: ReactNode; external?: boolean };

export type FooterLinkGroup = {
  title: string;
  links: readonly FooterLink[];
};

export type FooterOptions = {
  profile?: PortfolioProfile;
  asChild?: boolean;
  children?: ReactNode;
  className?: string;
  contentClassName?: string;
  brand?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  groups?: readonly FooterLinkGroup[];
  /** User pages: in-page section links for the Explore column. */
  explore?: readonly FooterLink[];
  credit?: ReactNode;
  /** Theme and language controls, shown at the end of the legal row next to the credit. */
  settings?: ReactNode;
  navigationLabel?: string;
  /** Right-hand MyDevStudio block, shown on user pages next to the page owner's brand. */
  platform?: ReactNode;
};
