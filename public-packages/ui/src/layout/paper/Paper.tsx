import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "../../styles/cn";

export type PaperRadius = "lg" | "xl";
export type PaperTitleLevel = 2 | 3 | 4 | 5 | 6;

export interface PaperProps extends HTMLAttributes<HTMLDivElement> {
  borderRadius?: PaperRadius;
  children?: ReactNode;
  /** Gentle card-to-muted gradient surface. Ignored when `glass` is on. */
  enhancedSurface?: boolean;
  /** Translucent, blurred surface for use over imagery or a Background. */
  glass?: boolean;
  /** Opt-in entrance, brand border and glow on hover or keyboard focus. */
  highlight?: boolean;
  /** Soft brand gradient line along the top edge. Default: true. */
  showAccent?: boolean;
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

const highlightClasses =
  "motion-reveal [--paper-glow:0_0_var(--effect-glow-blur)_color-mix(in_srgb,var(--primary)_calc(var(--effect-glow-opacity)*0.5*var(--shadow-level,1)),transparent)] hover:border-primary/30 hover:drop-shadow-(--paper-glow) focus-within:border-primary/30 focus-within:drop-shadow-(--paper-glow) motion-safe:hover:translate-y-[calc(var(--effect-motion-translate)*var(--motion-scale,1)/-3)]";

/** Group a short title and content on a bordered card surface. */
export function Paper({
  borderRadius = "lg",
  children,
  className,
  enhancedSurface = false,
  glass = false,
  highlight = false,
  showAccent = true,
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
        "relative flex min-w-0 flex-col gap-s overflow-hidden border border-border/75 p-md text-card-foreground wrap-anywhere motion-safe:transition-[border-color,box-shadow,filter,translate] motion-safe:motion-duration-fast",
        radiusClasses[borderRadius],
        glass ? "shadow-lg" : "shadow-md",
        glass
          ? "bg-card/80 backdrop-blur-md backdrop-saturate-125 dark:bg-card/65"
          : enhancedSurface
            ? "bg-linear-to-br from-card to-muted/70 dark:to-muted/50"
            : "bg-card",
        highlight && highlightClasses,
        className,
      )}
      data-slot="paper"
    >
      {showAccent ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-1 h-0.5 rounded-t-[inherit] bg-linear-to-r from-primary via-primary/55 to-transparent"
          data-slot="paper-accent"
        />
      ) : null}
      {showTitle && title && (
        <TitleTag className="m-0 text-base leading-tight font-semibold tracking-tight wrap-anywhere text-foreground">
          {title}
        </TitleTag>
      )}
      {children && <div className="flex min-w-0 flex-col gap-s">{children}</div>}
    </div>
  );
}
