"use client";

import type { CSSProperties, PointerEvent } from "react";
import { useState } from "react";

import { cn } from "../../styles/cn";
import { ButtonElement } from "./ButtonElement";
import { buttonVariants, iconButtonVariants } from "./styles";
import type { ButtonAppearance, ButtonEffect, ButtonProps, NativeButtonProps } from "./types";

export type { ButtonProps } from "./types";

const decoratedVariants = new Set(["primary", "subtle", "default", "outline", "secondary"]);

// Optional never props do not narrow the union when strictNullChecks is disabled.
function isNativeButton(props: ButtonProps): props is NativeButtonProps {
  return props.href === undefined;
}

export function Button(props: ButtonProps) {
  if (isNativeButton(props)) return <NativeButton {...props} />;

  const {
    className,
    size = "md",
    variant = "primary",
    startIcon,
    endIcon,
    children,
    ...linkProps
  } = props;
  return (
    <a
      className={
        variant === "unstyled"
          ? className
          : cn(buttonVariants({ size, variant }), "motion-press", className)
      }
      data-size={size}
      data-slot="button"
      data-variant={variant}
      {...linkProps}
    >
      {startIcon}
      {children}
      {endIcon}
    </a>
  );
}

function NativeButton(button: NativeButtonProps) {
  const {
    className,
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
    appearance: _appearance,
    effect: _effect,
    motion: _motion,
    presentation: _presentation,
    size: _size,
    variant: _variant,
    ...props
  } = button;
  const [spot, setSpot] = useState<{ x: number; y: number } | null>(null);
  const isDisabled = Boolean(disabled) || loading;
  const { appearanceValue, classes, effectValue, motionValue, sizeValue, unstyled, variantValue } =
    getNativeButtonStyle(button, isDisabled);
  const spotlight = effectValue === "spotlight";

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    onPointerMove?.(event);
    const rect = event.currentTarget.getBoundingClientRect();
    setSpot({ x: event.clientX - rect.left, y: event.clientY - rect.top });
  };

  const spotStyle = spot
    ? ({ "--spot-x": `${spot.x}px`, "--spot-y": `${spot.y}px` } as CSSProperties)
    : undefined;

  const content = (
    <>
      {loading && !skipStyles ? null : startIcon}
      {children}
      {endIcon}
    </>
  );

  return (
    <ButtonElement
      className={cn(
        !unstyled && classes,
        loading && !skipStyles && "relative",
        !unstyled && !isDisabled && "motion-press",
        buttonVariants.motionClass[motionValue],
        effectValue === "shimmer" && "motion-shimmer",
        spotlight && "group/studio",
        className,
      )}
      data-appearance={appearanceValue}
      data-effect={effectValue}
      data-motion={motionValue}
      data-size={skipStyles ? undefined : sizeValue}
      data-slot={skipStyles ? undefined : "button"}
      data-variant={skipStyles ? undefined : variantValue}
      disabled={isDisabled}
      loading={loading}
      loadingLabel={loadingLabel}
      onPointerMove={spotlight ? handlePointerMove : onPointerMove}
      showLoadingIndicator={!skipStyles}
      style={spotlight ? { ...spotStyle, ...style } : style}
      type={type}
      {...props}
    >
      <ButtonLayers appearance={appearanceValue} effect={effectValue} />
      {appearanceValue === "classic" && effectValue === "none" ? (
        content
      ) : (
        <span className="relative z-10 inline-flex items-center gap-[inherit]">{content}</span>
      )}
    </ButtonElement>
  );
}

function getNativeButtonStyle(
  {
    appearance,
    effect,
    motion,
    presentation,
    size,
    unstyled: skipStyles,
    variant,
  }: NativeButtonProps,
  isDisabled: boolean,
) {
  const iconControl = presentation === "icon";
  const variantValue = variant ?? (iconControl ? "default" : "primary");
  const sizeValue = size ?? (iconControl ? "default" : "md");
  const unstyled = skipStyles || variantValue === "unstyled";
  const animated = !unstyled && !isDisabled;
  const decorated = animated && decoratedVariants.has(variantValue);
  const appearanceValue = decorated ? (appearance ?? "classic") : "classic";
  const effectValue = animated ? (effect ?? "none") : "none";
  const motionValue = animated ? (motion ?? "none") : "none";
  const classes = iconControl
    ? iconButtonVariants({ size, variant })
    : buttonVariants({ appearance: appearanceValue, size: sizeValue, variant: variantValue });

  return { appearanceValue, classes, effectValue, motionValue, sizeValue, unstyled, variantValue };
}

function ButtonLayers({
  appearance,
  effect,
}: {
  appearance: ButtonAppearance;
  effect: ButtonEffect;
}) {
  return (
    <>
      {appearance !== "classic" && (
        <span aria-hidden="true" className={buttonVariants.appearanceLayer({ appearance })} />
      )}
      {effect === "spotlight" && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 [--studio-spotlight-opacity:8%] dark:[--studio-spotlight-opacity:40%] [background:radial-gradient(circle_3.25rem_at_var(--spot-x,50%)_var(--spot-y,50%),color-mix(in_srgb,var(--accent)_var(--studio-spotlight-opacity),transparent),transparent)] motion-safe:transition-opacity motion-safe:duration-[calc(150ms*var(--motion-scale,1))] group-focus-visible/studio:opacity-(--motion-decor) [@media(hover:hover)]:group-hover/studio:opacity-(--motion-decor) motion-reduce:hidden"
          data-slot="button-spotlight"
        />
      )}
    </>
  );
}
