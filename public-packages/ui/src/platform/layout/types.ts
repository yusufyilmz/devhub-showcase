import type { ReactNode } from "react";

import type { BackgroundProps } from "../../layout/background/types";
import type { ProductFooterProps } from "../../layout/footer/ProductFooter";
import type { ThemeToggleOptions } from "../../navigation/theme-toggle";
import type { headerLabels } from "./labels";

export type PlatformHeaderProps = {
  homeHref?: string;
  labels?: Partial<typeof headerLabels> & { skip?: string };
  companionLabels?: ThemeToggleOptions["companionLabels"];
  accountMenu?: ReactNode;
  action?: { href: string; signedIn: boolean };
  links?: { href: string; label: string }[];
  headerLanguage?: ReactNode;
};

export type PlatformFooterProps = {
  createHref?: string;
  homeHref?: string;
  footerGroups?: ProductFooterProps["footerGroups"];
  footerLabels?: ProductFooterProps["footerLabels"];
  footerLanguage?: ReactNode;
};

export type PlatformLayoutProps = PlatformHeaderProps &
  PlatformFooterProps & {
    /** Any `Background` settings, drawn across the window behind this page. */
    background?: BackgroundProps;
    children: ReactNode;
    className?: string;
    contentId?: string;
    mainClassName?: string;
    showFooter?: boolean;
  };
