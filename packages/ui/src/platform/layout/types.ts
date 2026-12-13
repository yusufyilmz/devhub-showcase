import type { ReactNode } from "react";

import type { Locale } from "@shared/i18n";

export type PlatformHeaderProps = {
  accountMenu?: ReactNode;
  action?: { href: string; signedIn: boolean };
  /** On the homepage, keep fragment-only links so navigating never reloads the document. */
  homePage?: boolean;
  headerLanguage?: ReactNode;
  locale?: Locale;
};

export type PlatformFooterProps = Pick<PlatformHeaderProps, "action" | "locale"> & {
  createHref?: string;
  footerLanguage?: ReactNode;
};

export type PlatformLayoutProps = PlatformHeaderProps &
  PlatformFooterProps & {
    children: ReactNode;
    className?: string;
    contentId?: string;
    mainClassName?: string;
    showFooter?: boolean;
  };
