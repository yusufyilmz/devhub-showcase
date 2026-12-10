import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "cn";

import { Divider } from "../divider";

export type FooterViewport = "desktop" | "mobile";

export interface FooterProps extends HTMLAttributes<HTMLElement> {
  /** Brand and the primary footer links. */
  brand?: ReactNode;
  /** Copyright line, written by the app for its owner. */
  copyright?: string;
  /** Footer links, rendered beside the brand. */
  navigation?: ReactNode;
  /** Settings such as theme mode and language selection, shown with the copyright. */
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
  desktop: "flex-row items-center justify-between",
  mobile: "flex-col gap-md",
} satisfies Record<FooterViewport, string>;

/**
 * Page footer with brand and links, a divider, then settings and copyright.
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
  const bottom =
    settings || copyright ? (
      <div className={cn("flex min-w-0 gap-s", bottomClasses[viewport])}>
        {settings && <div className="flex min-w-0 flex-wrap items-center gap-s">{settings}</div>}
        {copyright && (
          <p className="m-0 text-sm text-muted-foreground wrap-anywhere">{copyright}</p>
        )}
      </div>
    ) : null;

  return (
    <footer
      {...props}
      className={cn(
        "flex min-w-0 flex-col rounded-2xl border border-border bg-card text-card-foreground",
        shellClasses[viewport],
        className,
      )}
      data-viewport={viewport}
    >
      {top}
      {top && bottom && <Divider decorative />}
      {bottom}
    </footer>
  );
}
