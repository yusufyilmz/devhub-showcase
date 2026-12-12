"use client";

import type { CSSProperties, PointerEvent } from "react";
import { useState } from "react";

import { cn } from "cn";

import { ButtonElement } from "./ButtonElement";
import { expressiveButtonVariants } from "./expressive-styles";
import type { ExpressiveButtonMotion, ExpressiveButtonProps } from "./types";

const decoratedVariants = new Set(["primary", "subtle", "default", "outline", "secondary"]);

export function ExpressiveButton({
  className,
  variant = "primary",
  size = "md",
  appearance = "classic",
  effect = "none",
  motion = "none",
  loading = false,
  loadingLabel,
  startIcon,
  endIcon,
  disabled,
  children,
  type = "button",
  onPointerMove,
  style,
  unstyled: skipStyles = false,
  ...props
}: Omit<ExpressiveButtonProps, "presentation">) {
  const [spot, setSpot] = useState<{ x: number; y: number } | null>(null);
  const isDisabled = Boolean(disabled) || loading;
  const unstyled = skipStyles || variant === "unstyled";
  const decorated = !unstyled && !isDisabled && decoratedVariants.has(variant);
  const animated = !unstyled && !isDisabled;
  const appearanceValue = decorated ? appearance : "classic";
  const effectValue = animated ? effect : "none";
  const motionValue: ExpressiveButtonMotion = animated ? motion : "none";

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    onPointerMove?.(event);
    if (effectValue !== "spotlight") return;
    const rect = event.currentTarget.getBoundingClientRect();
    setSpot({ x: event.clientX - rect.left, y: event.clientY - rect.top });
  };

  const spotStyle = spot
    ? ({ "--spot-x": `${spot.x}px`, "--spot-y": `${spot.y}px` } as CSSProperties)
    : undefined;

  return (
    <ButtonElement
      className={cn(
        unstyled
          ? className
          : expressiveButtonVariants({ appearance: appearanceValue, className, size, variant }),
        unstyled && loading && "relative",
        !unstyled && !isDisabled && "motion-press",
        expressiveButtonVariants.motionClass[motionValue],
        effectValue === "shimmer" && "motion-shimmer",
        effectValue === "spotlight" && "group/studio",
      )}
      data-appearance={appearanceValue}
      data-effect={effectValue}
      data-motion={motionValue}
      data-presentation="expressive"
      data-slot="button"
      data-variant={variant}
      disabled={isDisabled}
      loading={loading}
      loadingLabel={loadingLabel}
      onPointerMove={handlePointerMove}
      style={{ ...spotStyle, ...style }}
      type={type}
      {...props}
    >
      {decorated && appearanceValue !== "classic" && (
        <span
          aria-hidden="true"
          className={expressiveButtonVariants.appearanceLayer({ appearance: appearanceValue })}
        />
      )}
      {effectValue === "spotlight" && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 [--studio-spotlight-opacity:8%] dark:[--studio-spotlight-opacity:40%] [background:radial-gradient(circle_3.25rem_at_var(--spot-x,50%)_var(--spot-y,50%),color-mix(in_srgb,var(--accent)_var(--studio-spotlight-opacity),transparent),transparent)] motion-safe:transition-opacity motion-safe:duration-[calc(150ms*var(--motion-scale,1))] group-focus-visible/studio:opacity-(--motion-decor) [@media(hover:hover)]:group-hover/studio:opacity-(--motion-decor) motion-reduce:hidden"
          data-slot="button-spotlight"
        />
      )}
      {loading ? (
        <>
          {children}
          {endIcon}
        </>
      ) : unstyled ? (
        // Unstyled buttons own their layout (grid tiles, rows), so children stay direct items.
        <>
          {startIcon}
          {children}
          {endIcon}
        </>
      ) : (
        <span className="relative z-10 inline-flex items-center gap-[inherit]">
          {startIcon}
          {children}
          {endIcon}
        </span>
      )}
    </ButtonElement>
  );
}
