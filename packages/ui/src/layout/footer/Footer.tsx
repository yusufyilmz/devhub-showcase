import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "../../theme/cn";
import { Typography } from "../../typography/typography";
import { Separator } from "../separator";

export type FooterViewport = "desktop" | "mobile";

export interface FooterProps extends HTMLAttributes<HTMLElement> {
  /** Brand and the primary footer links. */
  brand?: ReactNode;
  /** Copyright line, written by the app for its owner. */
  copyright?: string;
  /** Footer links, rendered beside the brand. */
  navigation?: ReactNode;
  /** Theme mode and language selection. On desktop they sit at the end of the last row. */
  settings?: ReactNode;
  /** Screen class. Mobile stacks each row. */
  viewport?: FooterViewport;
}

const shellClasses = {
  desktop: "gap-xl px-lg py-xl",
  mobile: "gap-lg px-md py-lg",
} satisfies Record<FooterViewport, string>;

const topClasses = {
  desktop: "flex-row justify-between",
  mobile: "flex-col gap-xl",
} satisfies Record<FooterViewport, string>;

const bottomClasses = {
  desktop: "flex-row flex-wrap items-center justify-between",
  mobile: "flex-col items-start gap-lg",
} satisfies Record<FooterViewport, string>;

/**
 * Page footer on the page background: brand and link columns, a divider, then the copyright with
 * theme and language settings. Desktop puts the copyright first and the settings at the end;
 * mobile shows the settings first and the copyright last.
 * Pass the copyright text from the app so each portfolio can name its owner.
 */
export function Footer({
  brand,
  className,
  copyright,
  navigation,
  settings,
  viewport = "desktop",
  ...props
}: FooterProps) {
  const top =
    brand || navigation ? (
      <div className={cn("flex min-w-0 gap-md", topClasses[viewport])}>
        {brand}
        {navigation}
      </div>
    ) : null;
  const settingsGroup = settings ? (
    <div className="flex min-w-0 flex-wrap items-center gap-md">{settings}</div>
  ) : null;
  const copyrightLine = copyright ? (
    <Typography
      as="p"
      className="m-0 text-xs text-muted-foreground wrap-anywhere"
      variant="inherit"
    >
      {copyright}
    </Typography>
  ) : null;
  const bottom =
    settings || copyright ? (
      <div className={cn("flex min-w-0 gap-s", bottomClasses[viewport])}>
        {viewport === "mobile" ? settingsGroup : copyrightLine}
        {viewport === "mobile" ? copyrightLine : settingsGroup}
      </div>
    ) : null;

  return (
    <footer
      {...props}
      className={cn(
        "flex min-w-0 flex-col bg-transparent text-foreground",
        shellClasses[viewport],
        className,
      )}
      data-viewport={viewport}
    >
      {top}
      {top && bottom && <Separator className="shrink opacity-70" decorative />}
      {bottom}
    </footer>
  );
}
