import type { ReactNode } from "react";

import type { PortfolioProfile } from "@internal/types";

export type HeaderLink = { href: string; label: string };

/** Where the links sit: next to the brand, centred, or next to the actions. */
export type HeaderAlign = "start" | "center" | "end";

export type HeaderOptions = {
  /** `platform`: MyDevStudio pages. `user`: a page owner's site, branded with their wordmark. */
  variant?: "platform" | "user";
  align?: HeaderAlign;
  /** User pages: the owner whose wordmark leads the header. */
  profile?: PortfolioProfile;
  /** User pages: where the wordmark links to. */
  homeHref?: string;
  asChild?: boolean;
  children?: ReactNode;
  /** Overrides the default brand (MyDevStudio, or the owner's wordmark). */
  brand?: ReactNode;
  links?: readonly HeaderLink[];
  /** Highlights this link; by default the header follows the section in view or the current path. */
  activeHref?: string;
  /** The one prominent button on the right, e.g. "My studio" or "Create your CV". */
  cta?: { href: string; label: ReactNode; external?: boolean };
  /** Compact controls after the divider: language, theme, account. */
  actions?: ReactNode;
  navigationLabel?: string;
  menuLabel?: string;
  className?: string;
  /** Width of the content row, e.g. to line up with the page's sections. */
  contentClassName?: string;
};
