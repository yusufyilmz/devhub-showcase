import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "cn";

export type PaperRadius = "lg" | "xl";
export type PaperTitleLevel = 2 | 3 | 4 | 5 | 6;

export interface PaperProps extends HTMLAttributes<HTMLDivElement> {
  borderRadius?: PaperRadius;
  children?: ReactNode;
  /** Opt-in entrance and subtle brand glow on hover or keyboard focus. */
  highlight?: boolean;
  /** Hides the title even when one is provided. */
  showTitle?: boolean;
  title?: string;
  /** Heading level for the title. Leave it out to render the title as plain text. */
  titleLevel?: PaperTitleLevel;
}

const radiusClasses = {
  lg: "rounded-lg",
  xl: "rounded-xl",
} satisfies Record<PaperRadius, string>;

const headingTags = {
  2: "h2",
  3: "h3",
  4: "h4",
  5: "h5",
  6: "h6",
} satisfies Record<PaperTitleLevel, "h2" | "h3" | "h4" | "h5" | "h6">;

export function Paper({
  borderRadius = "lg",
  children,
  className,
  highlight = false,
  showTitle = true,
  title,
  titleLevel,
  ...props
}: PaperProps) {
  const TitleTag = titleLevel ? headingTags[titleLevel] : "p";
  return (
    <div
      {...props}
      className={cn(
        "flex min-w-0 flex-col gap-s border border-border bg-card p-md text-card-foreground",
        radiusClasses[borderRadius],
        highlight &&
          "motion-reveal hover:shadow-[0_0_20px_--alpha(var(--primary)/20%)] focus-within:shadow-[0_0_20px_--alpha(var(--primary)/20%)] motion-safe:transition-shadow",
        className,
      )}
    >
      {showTitle && title && (
        <TitleTag className="m-0 text-sm leading-tight font-medium wrap-anywhere text-foreground">
          {title}
        </TitleTag>
      )}
      {children && <div className="flex min-w-0 flex-col gap-s">{children}</div>}
    </div>
  );
}
