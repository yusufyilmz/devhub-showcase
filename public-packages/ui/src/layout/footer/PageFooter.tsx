import type { ReactNode } from "react";

import type { ThemeModeSwitchProps } from "../../navigation/theme-mode-switch";
import { cn } from "../../styles/cn";
import { Footer } from "./Footer";
import { FooterThemeMode } from "./FooterThemeMode";
import type { FooterProps } from "./types";

export type PageFooterProps = Pick<
  FooterProps,
  | "action"
  | "className"
  | "contentClassName"
  | "copyright"
  | "credit"
  | "description"
  | "groups"
  | "navigationLabel"
> & {
  /** The app's logo or name, usually a link to its home. */
  brand: ReactNode;
  /** Language control beside the theme mode. */
  language?: ReactNode;
  /** Translated names for the theme mode control. */
  themeLabels?: ThemeModeSwitchProps["labels"];
  /** Replaces the theme mode and language controls. */
  settings?: ReactNode;
};

/** A responsive page footer with a theme mode control. The app supplies the brand, links and copy. */
export function PageFooter({
  contentClassName,
  language,
  settings,
  themeLabels,
  ...props
}: PageFooterProps) {
  return (
    <Footer
      {...props}
      contentClassName={cn("mx-auto w-full max-w-[1200px]", contentClassName)}
      settings={
        <div className="flex flex-wrap items-center gap-s md:me-[var(--footer-control-inset,0px)]">
          {settings ?? (
            <>
              <FooterThemeMode labels={themeLabels} />
              {language}
            </>
          )}
        </div>
      }
      viewport="responsive"
    />
  );
}
