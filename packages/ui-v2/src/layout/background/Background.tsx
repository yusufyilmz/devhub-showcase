import "./background.css";
import "./image-backgrounds.css";

import type { ComponentProps, CSSProperties, ReactNode } from "react";

import { cn } from "cn";

import { CursorSpotlight } from "./CursorSpotlight";
import { EffectLayer, ImageLayer } from "./EffectLayers";
import {
  animationArtwork,
  animationClass,
  type BackgroundAnimation,
  type BackgroundBlur,
  type BackgroundColorToken,
  type BackgroundCustomGradientType,
  type BackgroundDots,
  type BackgroundDotsOptions,
  type BackgroundEffect,
  type BackgroundGradient,
  type BackgroundGrid,
  type BackgroundGridOptions,
  type BackgroundImage,
  type BackgroundLines,
  type BackgroundLinesOptions,
  type BackgroundMask,
  type BackgroundMaskOptions,
  type BackgroundOverlay,
  type BackgroundPattern,
  type BackgroundSurface,
  backgroundRoot,
  blurClass,
  dotsLayer,
  dotsStyle,
  gradientClass,
  gridClass,
  gridLayer,
  gridStyle,
  layerBase,
  linesLayer,
  linesStyle,
  maskWindow,
  overlayClass,
  patternClass,
  surfaceFill,
  surfaceText,
} from "./styles";

/** A structured gradient. Colours are semantic roles, so the theme decides the hue. */
export type BackgroundCustomGradient = {
  type: BackgroundCustomGradientType;
  /** Linear only, in degrees. Defaults to 135. */
  angle?: number;
  /** Start colour role. Defaults to `primary`. */
  from?: BackgroundColorToken;
  /** End colour role. Defaults to `accent`. */
  to?: BackgroundColorToken;
  /** Radial centre, 0 to 100 percent. */
  x?: number;
  y?: number;
};

/** A gradient is either the named string or the structured object, never both. */
export type BackgroundGradientChoice =
  | { gradient?: BackgroundGradient; customGradient?: never }
  | { gradient?: never; customGradient: BackgroundCustomGradient };

export type BackgroundProps = Omit<ComponentProps<"div">, "children"> &
  BackgroundGradientChoice & {
    children?: ReactNode;
    /** Solid fill and matching text colour. Default: `default`. */
    surface?: BackgroundSurface;
    pattern?: BackgroundPattern;
    effect?: BackgroundEffect;
    /** Monochrome artwork layer. It does not mask the foreground. */
    image?: BackgroundImage;
    /** Sits in front of the other decorative layers. */
    overlay?: BackgroundOverlay;
    /** Blurs what is behind the Background. */
    blur?: BackgroundBlur;
    /** A preset, or options for the dot size, radius, colour role and opacity. */
    dots?: BackgroundDots | BackgroundDotsOptions;
    /** A preset, or options for the cell size, line thickness, colour role and opacity. */
    grid?: BackgroundGrid | BackgroundGridOptions;
    /** A preset, or options for the angle, spacing, thickness, colour role and opacity. */
    lines?: BackgroundLines | BackgroundLinesOptions;
    /** Reveals a grid artwork inside a window that follows the pointer or stays centred. */
    mask?: BackgroundMask | BackgroundMaskOptions;
    /** Decorative motion on its own artwork layer. Reduced motion stops it. */
    animation?: BackgroundAnimation;
    radius?: "none" | "sm" | "md" | "lg" | "xl" | "2xl" | "full";
    shadow?: "none" | "xs" | "sm" | "md" | "lg";
  };

const radiusDefault = "md";
const colorVar = (token: BackgroundColorToken | undefined, fallback: BackgroundColorToken) =>
  `var(--${token ?? fallback})`;

function clampPercent(value: number | undefined, fallback: number) {
  const number = value ?? fallback;
  return Math.min(100, Math.max(0, number));
}

/** Builds the gradient image from theme variables only. */
export function customGradientImage(gradient: BackgroundCustomGradient) {
  const from = colorVar(gradient.from, "primary");
  const to = colorVar(gradient.to, "accent");
  const x = clampPercent(gradient.x, 50);
  const y = clampPercent(gradient.y, 0);

  switch (gradient.type) {
    case "linear":
      return `linear-gradient(${gradient.angle ?? 135}deg, ${from}, ${to})`;
    case "radial":
      return `radial-gradient(circle at ${x}% ${y}%, color-mix(in oklab, ${from} 45%, transparent), transparent 70%)`;
    case "layered-radial":
      return `radial-gradient(circle at ${x}% ${y}%, color-mix(in oklab, ${from} 45%, transparent), transparent 60%), radial-gradient(circle at ${100 - x}% 100%, color-mix(in oklab, ${to} 35%, transparent), transparent 55%)`;
    case "spotlight-preview":
      return `radial-gradient(ellipse at ${x}% ${y}%, color-mix(in oklab, var(--foreground) 10%, transparent), transparent 60%)`;
  }
}

/**
 * Decorative page or section background. Every layer is optional and off by default,
 * sits behind the children, never captures the pointer and leaves the foreground unmasked.
 */
export function Background({
  children,
  className,
  style,
  surface = "default",
  gradient,
  customGradient,
  pattern,
  effect,
  image,
  overlay,
  blur,
  dots,
  grid,
  lines,
  mask,
  animation,
  radius = radiusDefault,
  shadow = "none",
  ...props
}: BackgroundProps) {
  const gradientClassName = gradient ? gradientClass[gradient] : undefined;
  const customStyle = customGradient
    ? ({ backgroundImage: customGradientImage(customGradient) } as CSSProperties)
    : undefined;
  const maskOptions: BackgroundMaskOptions | undefined =
    mask === "cursor-spotlight" ? { cursor: true } : mask === "fixed-spotlight" ? {} : mask;
  const maskX = `${clampPercent(maskOptions?.x, 50)}%`;
  const maskY = `${clampPercent(maskOptions?.y, 50)}%`;
  const maskRadius = `${clampPercent(maskOptions?.radius, 35)}%`;

  return (
    <div
      className={cn(backgroundRoot({ radius, shadow }), surfaceText[surface], className)}
      data-animation={animation}
      data-effect={effect}
      data-image={image}
      data-overlay={overlay}
      data-pattern={pattern}
      data-slot="background"
      data-surface={surface}
      style={style}
      {...props}
    >
      {blur ? (
        <div aria-hidden="true" className={cn(layerBase, blurClass[blur])} data-layer="blur" />
      ) : null}
      <div
        aria-hidden="true"
        className={cn(layerBase, surfaceFill[surface])}
        data-layer="surface"
      />
      {gradientClassName ? (
        <div
          aria-hidden="true"
          className={cn(layerBase, gradientClassName)}
          data-layer="gradient"
        />
      ) : null}
      {effect ? <EffectLayer effect={effect} /> : null}
      {image ? <ImageLayer image={image} /> : null}
      {pattern ? (
        <div
          aria-hidden="true"
          className={cn(layerBase, patternClass[pattern])}
          data-layer="pattern"
        />
      ) : null}
      {customGradient ? (
        <div
          aria-hidden="true"
          className={layerBase}
          data-layer="custom-gradient"
          style={customStyle}
        />
      ) : null}
      {grid ? (
        <div
          aria-hidden="true"
          className={cn(layerBase, gridLayer)}
          data-layer="grid"
          style={gridStyle(grid)}
        />
      ) : null}
      {lines ? (
        <div
          aria-hidden="true"
          className={cn(layerBase, linesLayer)}
          data-layer="lines"
          style={linesStyle(lines)}
        />
      ) : null}
      {dots ? (
        <div
          aria-hidden="true"
          className={cn(layerBase, dotsLayer)}
          data-layer="dots"
          style={dotsStyle(dots)}
        />
      ) : null}
      {animation ? (
        <div
          aria-hidden="true"
          className={cn(layerBase, animationArtwork, animationClass[animation])}
          data-layer="animation"
        />
      ) : null}
      {maskOptions?.cursor ? (
        <CursorSpotlight radius={maskRadius} x={maskX} y={maskY} />
      ) : maskOptions ? (
        <div
          aria-hidden="true"
          className={cn(layerBase, gridClass.regular, maskWindow)}
          data-layer="mask"
          data-mask="fixed-spotlight"
          style={
            {
              "--background-mask-radius": maskRadius,
              "--background-mask-x": maskX,
              "--background-mask-y": maskY,
            } as CSSProperties
          }
        />
      ) : null}
      {overlay ? (
        <div
          aria-hidden="true"
          className={cn(layerBase, overlayClass[overlay])}
          data-layer="overlay"
        />
      ) : null}
      {children}
    </div>
  );
}
