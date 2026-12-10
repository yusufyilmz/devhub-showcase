import { cn } from "cn";

import {
  cardAccentVariants,
  cardAppearanceVariants,
  cardBackdropVariants,
  cardHoverEffectVariants,
  cardMotionVariants,
  cardPatternVariants,
  cardSpotlightVariants,
  cardVariants,
} from "./styles";
import type { CardProps } from "./types";

export function Card({
  accent = "off",
  appearance = "default",
  backdrop = "none",
  children,
  className,
  description,
  hoverEffect = "none",
  layout = "stack",
  motion = "none",
  pattern = "off",
  showBody = true,
  showDescription = true,
  spotlight = "none",
  title,
  type = "default",
  ...props
}: CardProps) {
  const visibleDescription = showDescription && description ? description : null;
  const decorated =
    accent !== "off" || backdrop !== "none" || pattern !== "off" || spotlight !== "none";
  return (
    <article
      className={cn(
        cardVariants({ layout, type }),
        cardAppearanceVariants({ appearance }),
        cardHoverEffectVariants({ hoverEffect }),
        cardMotionVariants({ motion }),
        decorated && "isolate relative overflow-hidden",
        className,
      )}
      data-accent={accent}
      data-appearance={appearance}
      data-backdrop={backdrop}
      data-hover-effect={hoverEffect}
      data-layout={layout}
      data-motion={motion}
      data-pattern={pattern}
      data-slot="card"
      data-spotlight={spotlight}
      data-type={type}
      {...props}
    >
      {backdrop !== "none" ? (
        <span
          aria-hidden
          className={cardBackdropVariants({ backdrop })}
          data-slot="card-backdrop"
        />
      ) : null}
      {spotlight !== "none" ? (
        <span
          aria-hidden
          className={cardSpotlightVariants({ spotlight })}
          data-slot="card-spotlight"
        />
      ) : null}
      {pattern !== "off" ? (
        <span aria-hidden className={cardPatternVariants({ pattern })} data-slot="card-pattern" />
      ) : null}
      {accent !== "off" ? (
        <span aria-hidden className={cardAccentVariants({ accent })} data-slot="card-accent" />
      ) : null}
      {title || visibleDescription ? (
        <header className="flex min-w-0 flex-col gap-1">
          {title ? <h3 className="text-base font-semibold leading-5">{title}</h3> : null}
          {visibleDescription ? (
            <p className="text-sm leading-5 text-muted-foreground">{visibleDescription}</p>
          ) : null}
        </header>
      ) : null}
      {showBody && children ? <div className="text-sm leading-5">{children}</div> : null}
    </article>
  );
}
