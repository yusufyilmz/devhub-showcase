import { cn } from "cn";

import { landingContainerClassName, landingEyebrowClassName } from "../shared/landing-layout";
import { SectionIntro } from "../shared/section-intro";
import type { CTABlockProps } from "./types";

export function CTABlock({
  title,
  headingId,
  eyebrow,
  description,
  actions,
  note,
  variant = "standard",
  className,
  children,
  ...props
}: CTABlockProps) {
  const landing = variant === "landing";

  if (landing) {
    return (
      <section
        aria-labelledby={headingId}
        className={cn(landingContainerClassName, "relative mb-8 overflow-hidden", className)}
        {...props}
      >
        <div
          className={cn(
            "relative isolate overflow-hidden rounded-xl border border-border",
            "bg-[radial-gradient(ellipse_at_90%_100%,color-mix(in_srgb,var(--primary)_13%,transparent),transparent_65%),color-mix(in_srgb,var(--card)_40%,transparent)]",
            "px-8 py-14 sm:px-12 sm:py-16",
          )}
        >
          <div className="relative z-10 grid max-w-3xl gap-6">
            {eyebrow ? <p className={landingEyebrowClassName}>{eyebrow}</p> : null}
            <h2
              className="m-0 font-display text-balance text-[clamp(2.7rem,5vw,4.25rem)] font-medium leading-[1.07] tracking-[-0.05em] [&_span]:text-primary"
              id={headingId}
            >
              {title}
            </h2>
            {description ? (
              <p className="m-0 max-w-xl text-[13px] leading-relaxed text-muted-foreground">
                {description}
              </p>
            ) : null}
            {children}
            <div className="flex flex-wrap items-center gap-4">
              {actions}
              {note ? (
                <span className="font-mono text-[9px] tracking-wide text-muted-foreground uppercase">
                  {note}
                </span>
              ) : null}
            </div>
          </div>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-8 right-6 text-[clamp(8rem,22vw,20rem)] leading-none font-light text-primary/12 select-none sm:right-12"
          >
            ↗
          </span>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby={headingId} className={cn("py-8", className)} {...props}>
      <div className="grid min-w-0 justify-items-center gap-4 rounded-xl border border-border/75 bg-linear-to-br from-primary/10 via-card to-card p-6 text-center wrap-anywhere sm:p-10">
        <SectionIntro
          align="center"
          description={description}
          eyebrow={eyebrow}
          headingId={headingId}
          title={title}
          variant="standard"
        />
        {children}
        {actions ? (
          <div className="flex min-w-0 max-w-full flex-wrap justify-center gap-3">{actions}</div>
        ) : null}
        {note ? <p className="text-sm text-muted-foreground">{note}</p> : null}
      </div>
    </section>
  );
}
