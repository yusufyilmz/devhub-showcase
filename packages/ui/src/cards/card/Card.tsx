"use client";

import type { CSSProperties, PointerEvent } from "react";

import { Slot } from "radix-ui";

import { cn } from "../../theme/cn";
import {
  cardAccentVariants,
  cardAppearanceVariants,
  cardBackdropVariants,
  cardHoverEffectVariants,
  cardInteractionVariants,
  cardMotionVariants,
  cardPatternVariants,
  cardSpotlightVariants,
  cardVariants,
} from "./styles";
import type { CardProps } from "./types";

/** The spotlight reads its centre from these variables, so moving it never re-renders. */
function moveSpotlight(event: PointerEvent<HTMLElement>) {
  if (event.pointerType === "touch") return;
  const bounds = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
  event.currentTarget.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
}

function accentStyle(
  position: NonNullable<CardProps["accent"]>,
  gradient: string | undefined,
  size: number | undefined,
): CSSProperties | undefined {
  if (!gradient && !size) return undefined;
  const side = position === "left" || position === "right" ? "width" : "height";
  return {
    ...(gradient ? { background: gradient } : null),
    ...(size ? { [side]: size } : null),
  };
}

type CardLayersProps = Pick<CardProps, "accentGradient" | "accentSize"> &
  Required<Pick<CardProps, "accent" | "backdrop" | "pattern" | "spotlight">>;

/** Decoration only, painted behind the content and hidden from assistive tech. */
function CardLayers({
  accent,
  accentGradient,
  accentSize,
  backdrop,
  pattern,
  spotlight,
}: CardLayersProps) {
  return (
    <>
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
        <span
          aria-hidden
          className={cardAccentVariants({ accent })}
          data-slot="card-accent"
          style={accentStyle(accent, accentGradient, accentSize)}
        />
      ) : null}
    </>
  );
}

function hasDecoration({ accent, backdrop, pattern, spotlight }: CardLayersProps) {
  return accent !== "off" || backdrop !== "none" || pattern !== "off" || spotlight !== "none";
}

function surfaceEffects({ interaction, type }: Pick<CardProps, "interaction" | "type">) {
  return {
    "data-hover": interaction === "lift" ? "lift" : undefined,
    "data-material": type === "glass" ? "glass" : undefined,
  };
}

export function Card({
  accent = "off",
  accentGradient,
  accentSize,
  allowOverflow = false,
  appearance = "default",
  asChild = false,
  backdrop = "none",
  children,
  className,
  description,
  fullWidth = false,
  hoverEffect = "none",
  interaction = "static",
  layout = "stack",
  motion = "none",
  motionDelay,
  onPointerMove,
  pattern = "off",
  showBody = true,
  shimmer = false,
  showDescription = true,
  spotlight = "none",
  style,
  title,
  type = "default",
  ...props
}: CardProps) {
  const visibleDescription = showDescription && description ? description : null;
  const decorated = hasDecoration({ accent, backdrop, pattern, spotlight });
  const slotted = asChild && !decorated;
  const shell = {
    ...surfaceEffects({ interaction, type }),
    "data-hover-effect": hoverEffect,
    "data-interaction": interaction,
    "data-motion": motion,
    ...props,
    className: cn(
      cardVariants({ layout, type }),
      cardInteractionVariants({ interaction }),
      spotlight !== "none" && "group/card",
      cardAppearanceVariants({ appearance }),
      cardHoverEffectVariants({ hoverEffect }),
      cardMotionVariants({ motion }),
      decorated && "isolate",
      shimmer && "motion-border-shimmer",
      decorated && !allowOverflow && "overflow-hidden",
      fullWidth && "w-full",
      className,
    ),
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      onPointerMove?.(event);
      if (spotlight !== "none") moveSpotlight(event);
    },
    style: motionDelay
      ? { animationDelay: `calc(${motionDelay}ms * var(--motion-scale, 1))`, ...style }
      : style,
  };
  // Decoration layers and the header are siblings of the content, so a slotted card has neither.
  if (slotted) {
    return (
      <Slot.Root data-slot="card" data-type={type} {...shell}>
        {children}
      </Slot.Root>
    );
  }
  return (
    <article
      data-accent={accent}
      data-appearance={appearance}
      data-backdrop={backdrop}
      data-layout={layout}
      data-pattern={pattern}
      data-shimmer={shimmer || undefined}
      data-slot="card"
      data-spotlight={spotlight}
      data-type={type}
      {...shell}
    >
      <CardLayers
        accent={accent}
        accentGradient={accentGradient}
        accentSize={accentSize}
        backdrop={backdrop}
        pattern={pattern}
        spotlight={spotlight}
      />
      {title || visibleDescription ? (
        <header className="flex min-w-0 flex-col gap-xs">
          {title ? <h3 className="text-base font-semibold leading-5">{title}</h3> : null}
          {visibleDescription ? (
            <p className="text-sm leading-5 text-muted-foreground">{visibleDescription}</p>
          ) : null}
        </header>
      ) : null}
      {showBody &&
        (layout === "custom"
          ? children
          : children != null && <div className="text-sm leading-5">{children}</div>)}
    </article>
  );
}
