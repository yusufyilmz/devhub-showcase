import type { ReactNode } from "react";

import type { Locale } from "@shared/i18n";

export type StudioHeaderProps = {
  locale?: Locale;
  /** Workspace-specific destinations already filtered by the app. */
  links?: { href: string; label: string }[];
  search?: ReactNode;
  tools?: ReactNode;
};
export type StudioFooterProps = {
  locale?: Locale;
  footerLanguage?: ReactNode;
};
export type StudioLayoutProps = StudioHeaderProps &
  StudioFooterProps & {
    /** Studio screens provide their own main landmark with this id. */
    contentId?: string;
    children: ReactNode;
    showFooter?: boolean;
  };
