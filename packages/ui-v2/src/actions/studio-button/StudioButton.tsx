import type { ComponentProps, CSSProperties, PointerEvent, ReactNode } from "react";
import { useState } from "react";

import { cn } from "cn";

import { Spinner } from "../../feedback/spinner";
import { studioButtonVariants } from "./styles";

export type StudioButtonAppearance = "classic" | "signature" | "aurora" | "glass" | "luminous";
export type StudioButtonEffect = "none" | "shimmer" | "spotlight";
export type StudioButtonMotion = "none" | "lift" | "glow" | "sweep";

export type StudioButtonProps = Omit<ComponentProps<"button">, "color"> & {
  variant?:
    | "primary"
    | "subtle"
    | "default"
    | "outline"
    | "secondary"
    | "ghost"
    | "text"
    | "link"
    | "destructive"
    | "unstyled";
  size?: "sm" | "md" | "lg" | "xl";
  /** Decorative layer behind the content. Classic keeps the original styling. */
  appearance?: StudioButtonAppearance;
  /** One-shot sweep or cursor spotlight. Only enabled, non-loading buttons animate. */
  effect?: StudioButtonEffect;
  /** Hover and focus motion: a 2px lift, a soft halo or one light sweep. Enabled buttons only. */
  motion?: StudioButtonMotion;
  loading?: boolean;
  loadingLabel?: string;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
};

const decoratedVariants = new Set(["primary", "subtle", "default", "outline", "secondary"]);

export function StudioButton({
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
  ...props
}: StudioButtonProps) {
  const [spot, setSpot] = useState<{ x: number; y: number } | null>(null);
  const isDisabled = Boolean(disabled) || loading;
  const unstyled = variant === "unstyled";
  const decorated = !unstyled && !isDisabled && decoratedVariants.has(variant);
  const animated = !unstyled && !isDisabled;
  const appearanceValue = decorated ? appearance : "classic";
  const effectValue = animated ? effect : "none";
  const motionValue: StudioButtonMotion = animated ? motion : "none";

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
    <button
      aria-busy={loading || undefined}
      className={cn(
        unstyled
          ? className
          : studioButtonVariants({ appearance: appearanceValue, className, size, variant }),
        unstyled && loading && "relative",
        !unstyled && !isDisabled && "motion-press",
        studioButtonVariants.motionClass[motionValue],
        effectValue === "shimmer" && "motion-shimmer",
        effectValue === "spotlight" && "group/studio",
      )}
      data-appearance={appearanceValue}
      data-effect={effectValue}
      data-motion={motionValue}
      data-slot="studio-button"
      data-variant={variant}
      disabled={isDisabled}
      onPointerMove={handlePointerMove}
      style={{ ...spotStyle, ...style }}
      type={type}
      {...props}
    >
      {decorated && appearanceValue !== "classic" && (
        <span
          aria-hidden="true"
          className={studioButtonVariants.appearanceLayer({ appearance: appearanceValue })}
        />
      )}
      {effectValue === "spotlight" && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 [--studio-spotlight-opacity:8%] dark:[--studio-spotlight-opacity:40%] [background:radial-gradient(circle_3.25rem_at_var(--spot-x,50%)_var(--spot-y,50%),color-mix(in_srgb,var(--accent)_var(--studio-spotlight-opacity),transparent),transparent)] motion-safe:transition-opacity motion-safe:duration-[calc(150ms*var(--motion-scale,1))] group-focus-visible/studio:opacity-(--motion-decor) [@media(hover:hover)]:group-hover/studio:opacity-(--motion-decor) motion-reduce:hidden"
          data-slot="studio-button-spotlight"
        />
      )}
      {loading ? (
        <>
          <span aria-hidden="true" className="invisible inline-flex items-center gap-[inherit]">
            {children}
            {endIcon}
          </span>
          <span className="absolute inset-0 grid place-items-center">
            <Spinner label={loadingLabel} />
          </span>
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
    </button>
  );
}
