"use client";

import type { CSSProperties, PointerEvent } from "react";

import { Slot } from "radix-ui";

import { cn } from "@shared/theme/cn";

import { LightingLayer } from "../../effects/surface/LightingLayer";
import { resolveSurface, surfaceAttributes } from "../../effects/surface/surface";
import { EffectLayer } from "../../layout/background/EffectLayers";
import { Typography } from "../../typography/typography";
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
  Required<Pick<CardProps, "accent" | "backdrop" | "pattern" | "spotlight">> &
  Pick<ReturnType<typeof resolveSurface>, "effect" | "lighting">;

/** Decoration only, painted behind the content and hidden from assistive tech. */
function CardLayers({
  accent,
  accentGradient,
  accentSize,
  backdrop,
  effect,
  lighting,
  pattern,
  spotlight,
}: CardLayersProps) {
  return (
    <>
      {effect !== "none" ? <EffectLayer effect={effect} /> : null}
      {backdrop !== "none" ? (
        <span
          aria-hidden
          className={cardBackdropVariants({ backdrop })}
          data-slot="card-backdrop"
        />
      ) : null}
      <LightingLayer data-slot="card-lighting" lighting={lighting} />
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

function hasDecoration(layers: CardLayersProps) {
  const { accent, backdrop, effect, lighting, pattern, spotlight } = layers;
  return (
    accent !== "off" ||
    backdrop !== "none" ||
    effect !== "none" ||
    (lighting !== "none" && lighting !== "edge") ||
    pattern !== "off" ||
    spotlight !== "none"
  );
}

function cardSurface(
  surface: ReturnType<typeof resolveSurface>,
  layers: CardLayersProps,
  { interaction, shimmer, type }: Pick<CardProps, "interaction" | "shimmer" | "type">,
) {
  const effects = surfaceAttributes(surface);
  const decorated = hasDecoration(layers);
  return {
    attributes: {
      ...effects,
      "data-hover": interaction === "lift" ? "lift" : undefined,
      "data-material": effects["data-material"] ?? (type === "glass" ? "glass" : undefined),
    },
    // The shine sweep travels past the edge.
    clipped: decorated || surface.borderEffect === "shine",
    decorated,
    // The shimmer draws on the same ::before as the border effects.
    shimmering: shimmer && surface.borderEffect === "none",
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
  borderEffect,
  children,
  className,
  description,
  effect,
  fullWidth = false,
  hoverEffect = "none",
  interaction = "static",
  layout = "stack",
  lighting,
  material,
  motion = "none",
  motionDelay,
  onPointerMove,
  pattern = "off",
  composition,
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
  const surface = resolveSurface({ borderEffect, composition, effect, lighting, material });
  const layers = {
    accent,
    accentGradient,
    accentSize,
    backdrop,
    effect: surface.effect,
    lighting: surface.lighting,
    pattern,
    spotlight,
  };
  const { attributes, clipped, decorated, shimmering } = cardSurface(surface, layers, {
    interaction,
    shimmer,
    type,
  });
  const slotted = asChild && !decorated;
  const shell = {
    ...attributes,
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
      shimmering && "motion-border-shimmer",
      clipped && !allowOverflow && "overflow-hidden",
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
      data-shimmer={shimmering || undefined}
      data-slot="card"
      data-spotlight={spotlight}
      data-type={type}
      {...shell}
    >
      <CardLayers {...layers} />
      {title || visibleDescription ? (
        <header className="flex min-w-0 flex-col gap-xs">
          {title ? (
            <Typography as="h3" className="text-base font-semibold leading-5" variant="inherit">
              {title}
            </Typography>
          ) : null}
          {visibleDescription ? (
            <Typography
              as="p"
              className="text-sm leading-5 text-muted-foreground"
              variant="inherit"
            >
              {visibleDescription}
            </Typography>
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
