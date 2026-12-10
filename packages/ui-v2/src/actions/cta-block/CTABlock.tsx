import type { ComponentProps, ReactNode } from "react";

import { cn } from "cn";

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
  return (
    <section
      aria-labelledby={headingId}
      className={cn(
        "relative isolate grid min-w-0 gap-4 overflow-hidden rounded-xl border border-border bg-card p-6 text-card-foreground",
        landing && "bg-gradient-to-b from-card to-muted p-8",
        (layout === "compact" || !landing) && "text-center",
        entrance && "motion-reveal",
        className,
      )}
      data-layout={layout}
      data-variant={variant}
      {...props}
    >
      {eyebrow && (
        <p className="m-0 text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "m-0 text-balance font-semibold tracking-tight wrap-anywhere",
          landing ? "text-4xl" : "text-2xl",
        )}
        id={headingId}
      >
        {title}
      </h2>
      {description && (
        <div className="max-w-prose text-pretty text-muted-foreground">{description}</div>
      )}
      {actions && (
        <div
          className={cn("flex min-w-0 flex-wrap gap-2", layout === "compact" && "justify-center")}
        >
          {actions}
        </div>
      )}
      {note && <div className="text-xs text-muted-foreground">{note}</div>}
    </section>
  );
}
