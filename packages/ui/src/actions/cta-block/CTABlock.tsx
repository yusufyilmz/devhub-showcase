import type { ComponentProps, ReactNode } from "react";

import { cn } from "@shared/theme/cn";

import { Typography } from "../../typography/typography";

export type CTABlockProps = Omit<ComponentProps<"section">, "title"> & {
  title: ReactNode;
  headingId: string;
  eyebrow?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  note?: ReactNode;
  layout?: "default" | "compact";
  variant?: "standard" | "landing";
  /** Opt-in 400ms entrance. Off by default. */
  entrance?: boolean;
};

/* Standard: a centred card with the soft primary wash used on the live site. */
const standardSurface =
  "justify-items-center rounded-xl border border-border/75 bg-linear-to-br from-primary/10 via-card to-card text-center";

/* Landing: a left-aligned closing panel with a corner glow and a large arrow glyph behind it. */
const landingSurface =
  "rounded-xl border border-border bg-card/40 bg-radial-[ellipse_at_90%_100%] from-primary/13 to-transparent to-65%";

const sectionClass = (landing: boolean, compact: boolean) =>
  cn(
    "@container relative isolate grid min-w-0 grid-cols-[minmax(0,1fr)] gap-md overflow-hidden text-card-foreground wrap-anywhere",
    landing ? landingSurface : standardSurface,
    landing && !compact && "px-7 py-9 md:px-[55px] md:py-[62px]",
    landing && compact && "p-6",
    !landing && !compact && "p-md sm:p-xl",
    !landing && compact && "p-6",
  );

const eyebrowClass = (landing: boolean) =>
  cn(
    "relative m-0 text-primary",
    landing ? "font-mono text-xs tracking-widest uppercase" : "text-sm font-semibold",
  );

const headingClass = (landing: boolean, compact: boolean) =>
  cn(
    "relative m-0 text-balance",
    landing &&
      !compact &&
      "text-[48px] leading-[1.07] font-medium tracking-[-0.05em] md:text-[clamp(43px,5vw,68px)]",
    landing && compact && "text-[30px] leading-tight font-medium tracking-[-0.04em]",
    !landing && "text-2xl leading-tight font-semibold tracking-tight sm:text-3xl md:text-4xl",
  );

const descriptionClass = (landing: boolean, compact: boolean) =>
  cn(
    "relative max-w-prose text-pretty text-muted-foreground",
    landing ? "text-[13px]" : "leading-relaxed",
    landing && !compact && "mb-3",
  );

const actionsClass = (landing: boolean, compact: boolean) =>
  cn(
    "relative flex min-w-0 max-w-full flex-wrap gap-s",
    !landing && "justify-center",
    "[&_[data-slot=button]:not([data-variant=primary]):not([data-variant=subtle])]:h-auto [&_[data-slot=button]:not([data-variant=primary]):not([data-variant=subtle])]:min-h-10 [&_[data-slot=button]]:min-w-0 [&_[data-slot=button]]:max-w-full [&_[data-slot=button]]:whitespace-normal",
    compact &&
      "w-full [&_[data-slot=button]]:w-full [&_[data-slot=button]:not([data-variant=primary]):not([data-variant=subtle])]:min-h-11 @min-[36rem]:[&_[data-slot=button]]:w-auto",
  );

const noteClass = (landing: boolean) =>
  cn(
    "relative text-muted-foreground",
    landing ? "font-mono text-[9px] tracking-wide uppercase" : "text-sm",
  );

const glyphClass = (compact: boolean) =>
  cn(
    "pointer-events-none absolute -z-10 font-[250] leading-[1.3] text-primary/12 select-none",
    compact
      ? "top-2.5 right-3.5 text-[72px]"
      : "top-5 -right-[30px] text-[240px] md:-top-[35px] md:right-[55px] md:text-[330px]",
  );

/**
 * A closing call to action. `standard` is a centred card; `landing` is the large homepage panel.
 * `compact` fits narrow columns: actions stack full width until the block is 36rem wide.
 */
export function CTABlock({
  title,
  headingId,
  eyebrow,
  description,
  actions,
  note,
  layout = "default",
  variant = "standard",
  entrance = false,
  className,
  ...props
}: CTABlockProps) {
  const landing = variant === "landing";
  const compact = layout === "compact";

  return (
    <section
      aria-labelledby={headingId}
      className={cn(sectionClass(landing, compact), entrance && "motion-reveal", className)}
      data-layout={layout}
      data-variant={variant}
      {...props}
    >
      {eyebrow && (
        <Typography as="p" className={eyebrowClass(landing)} variant="inherit">
          {eyebrow}
        </Typography>
      )}
      <Typography
        as="h2"
        className={headingClass(landing, compact)}
        id={headingId}
        variant="inherit"
      >
        {title}
      </Typography>
      {description && <div className={descriptionClass(landing, compact)}>{description}</div>}
      {actions && <div className={actionsClass(landing, compact)}>{actions}</div>}
      {note && <div className={noteClass(landing)}>{note}</div>}
      {landing && (
        <span aria-hidden="true" className={glyphClass(compact)} data-slot="cta-glyph">
          ↗
        </span>
      )}
    </section>
  );
}
