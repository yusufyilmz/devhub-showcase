import type { ReactNode } from "react";

import type { ProductFooterProps } from "../../layout/footer/ProductFooter";
import type { ThemeToggleOptions } from "../../navigation/theme-toggle";
import type { headerLabels } from "./labels";

export type StudioHeaderProps = {
  homeHref?: string;
  labels?: Partial<typeof headerLabels> & { skip?: string };
  companionLabels?: ThemeToggleOptions["companionLabels"];
  /** Workspace-specific destinations already filtered by the app. */
  links?: { href: string; label: string }[];
  search?: ReactNode;
  tools?: ReactNode;
};
export type StudioFooterProps = {
  homeHref?: string;
  footerGroups?: ProductFooterProps["footerGroups"];
  footerLabels?: ProductFooterProps["footerLabels"];
  footerLanguage?: ReactNode;
};
export type StudioLayoutProps = StudioHeaderProps &
  StudioFooterProps & {
    /** Studio screens provide their own main landmark with this id. */
    contentId?: string;
    children: ReactNode;
    showFooter?: boolean;
  };
