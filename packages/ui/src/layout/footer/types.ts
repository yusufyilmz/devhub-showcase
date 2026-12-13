import type { HTMLAttributes, ReactNode } from "react";

import type { PortfolioProfile } from "@shared/types";

export type FooterViewport = "desktop" | "mobile" | "responsive";

export type FooterLink = { id?: string; href: string; label: ReactNode; external?: boolean };

export type FooterLinkGroup = {
  title: string;
  links: readonly FooterLink[];
};

type FooterProfile = Pick<
  PortfolioProfile,
  | "email"
  | "footer"
  | "github"
  | "linkedin"
  | "name"
  | "portfolioLanguage"
  | "website"
  | "websiteFields"
>;

export interface FooterProps extends HTMLAttributes<HTMLElement> {
  action?: ReactNode;
  /** Use the child as the root, with the caller's attributes and classes. */
  asChild?: boolean;
  brand?: ReactNode;
  contentClassName?: string;
  /** Copyright line supplied by the app. Takes precedence over credit. */
  copyright?: string;
  credit?: ReactNode;
  description?: ReactNode;
  /** In-page links for the portfolio's Explore column. */
  explore?: readonly FooterLink[];
  groups?: readonly FooterLinkGroup[];
  /** Custom navigation takes precedence over link groups. */
  navigation?: ReactNode;
  navigationLabel?: string;
  /** MyDevStudio invitation beside the navigation columns. */
  platform?: ReactNode;
  /** Supply a published portfolio to derive the owner mark, copy, contact links and credit. */
  profile?: FooterProfile;
  /** Theme mode and language selection. On desktop they sit at the end of the last row. */
  settings?: ReactNode;
  /** Screen class. Mobile stacks each row. */
  viewport?: FooterViewport;
}

export type FooterOptions = FooterProps;
