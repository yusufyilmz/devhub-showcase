import "./cta-block.css";

import { cn } from "cn";

import type { CTABlockProps } from "./types";

export function CTABlock({
  title,
  headingId,
  eyebrow,
  description,
  actions,
  note,
  variant = "standard",
  layout = "default",
  className,
  children,
  ...props
}: CTABlockProps) {
  const landing = variant === "landing";
  const compact = layout === "compact";
  return (
    <section
      aria-labelledby={headingId}
      className={cn(
        landing ? "home-final home-cta mb-lg" : "py-lg",
        landing && !compact && "home-container",
        compact && "@container relative w-full min-w-0",
        className,
      )}
      data-cta-layout={layout}
      {...props}
    >
      <div
        className={cn(
          landing
            ? "home-final-inner"
            : "grid min-w-0 grid-cols-[minmax(0,1fr)] justify-items-center gap-md rounded-xl border border-border/75 bg-linear-to-br from-primary/10 via-card to-card text-center wrap-anywhere",
          !landing && !compact && "p-md sm:p-xl",
          compact &&
            "grid min-w-0 max-w-full grid-cols-[minmax(0,1fr)] gap-md p-[24px] wrap-anywhere",
        )}
      >
        {eyebrow && (
          <p className={landing ? "home-eyebrow" : "text-sm font-semibold text-primary"}>
            {eyebrow}
          </p>
        )}
        <h2
          className={
            landing
              ? undefined
              : "m-0 text-balance text-2xl font-semibold leading-tight tracking-tight sm:text-3xl md:text-4xl"
          }
          id={headingId}
        >
          {title}
        </h2>
        {description && (
          <p
            className={
              landing ? undefined : "m-0 max-w-prose leading-relaxed text-muted-foreground"
            }
          >
            {description}
          </p>
        )}
        {children}
        <CTAActions compact={compact} landing={landing}>
          {actions}
        </CTAActions>
        {note && (
          <span className={landing ? "home-final-note" : "text-sm text-muted-foreground"}>
            {note}
          </span>
        )}
      </div>
      {landing && (
        <span aria-hidden="true" className="home-final-glyph">
          ↗
        </span>
      )}
    </section>
  );
}

function CTAActions({
  children,
  compact,
  landing,
}: {
  children: CTABlockProps["actions"];
  compact: boolean;
  landing: boolean;
}) {
  if (!children || (landing && !compact)) return children;

  return (
    <div
      className={cn(
        "flex min-w-0 max-w-full flex-wrap justify-center gap-s [&_[data-slot=button]]:h-auto [&_[data-slot=button]]:min-h-10 [&_[data-slot=button]]:min-w-0 [&_[data-slot=button]]:max-w-full [&_[data-slot=button]]:whitespace-normal [&_[data-slot=button]]:wrap-anywhere",
        compact &&
          "w-full [&_[data-slot=button]]:w-full [&_[data-slot=button]]:min-h-11 [&_[data-slot=button]]:py-xs @min-[36rem]:[&_[data-slot=button]]:w-auto",
      )}
    >
      {children}
    </div>
  );
}
