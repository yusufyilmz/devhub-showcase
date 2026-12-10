import type { ComponentProps, CSSProperties, ReactNode } from "react";

import { cn } from "cn";

import { CursorSpotlight } from "./CursorSpotlight";
import {
  animationArtwork,
  animationClass,
  type BackgroundAnimation,
  type BackgroundBlur,
  type BackgroundColorToken,
  type BackgroundCustomGradientType,
  type BackgroundDots,
  type BackgroundEffect,
  type BackgroundGradient,
  type BackgroundGrid,
  type BackgroundImage,
  type BackgroundLines,
  type BackgroundMask,
  type BackgroundOverlay,
  type BackgroundPattern,
  type BackgroundSurface,
  backgroundRoot,
  blurClass,
  dotsClass,
  effectClass,
  gradientClass,
  gridClass,
  imageClass,
  layerBase,
  linesClass,
  maskWindow,
  overlayClass,
  patternClass,
  surfaceFill,
  surfaceText,
} from "./styles";

/** Effects whose light settles in once on load, as on the live site. */
const washEffects = new Set<string>(["aurora", "mesh", "orbs", "spotlight"]);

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
    dots?: BackgroundDots;
    grid?: BackgroundGrid;
    lines?: BackgroundLines;
    /** Reveals a grid artwork inside a window that follows the pointer or stays centred. */
    mask?: BackgroundMask;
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
  const maskRadius = { "--background-mask-radius": "35%" } as CSSProperties;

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
        <div
          aria-hidden="true"
          className={cn(layerBase, blurClass[blur])}
          data-background-layer="blur"
        />
      ) : null}
      <div
        aria-hidden="true"
        className={cn(layerBase, surfaceFill[surface])}
        data-background-layer="surface"
      />
      {gradientClassName ? (
        <div
          aria-hidden="true"
          className={cn(layerBase, gradientClassName)}
          data-background-layer="gradient"
        />
      ) : null}
      {effect ? (
        <div
          aria-hidden="true"
          className={cn(
            layerBase,
            effectClass[effect],
            washEffects.has(effect) && "motion-wash-in",
          )}
          data-background-layer="effect"
        />
      ) : null}
      {image ? (
        <div
          aria-hidden="true"
          className={cn(layerBase, imageClass[image])}
          data-background-layer="image"
        />
      ) : null}
      {pattern ? (
        <div
          aria-hidden="true"
          className={cn(layerBase, patternClass[pattern])}
          data-background-layer="pattern"
        />
      ) : null}
      {customGradient ? (
        <div
          aria-hidden="true"
          className={layerBase}
          data-background-layer="custom-gradient"
          style={customStyle}
        />
      ) : null}
      {grid ? (
        <div
          aria-hidden="true"
          className={cn(layerBase, gridClass[grid])}
          data-background-layer="grid"
        />
      ) : null}
      {lines ? (
        <div
          aria-hidden="true"
          className={cn(layerBase, linesClass[lines])}
          data-background-layer="lines"
        />
      ) : null}
      {dots ? (
        <div
          aria-hidden="true"
          className={cn(layerBase, dotsClass[dots])}
          data-background-layer="dots"
        />
      ) : null}
      {animation ? (
        <div
          aria-hidden="true"
          className={cn(layerBase, animationArtwork, animationClass[animation])}
          data-background-layer="animation"
        />
      ) : null}
      {mask === "cursor-spotlight" ? <CursorSpotlight /> : null}
      {mask === "fixed-spotlight" ? (
        <div
          aria-hidden="true"
          className={cn(layerBase, gridClass.regular, maskWindow)}
          data-background-layer="mask"
          data-mask="fixed-spotlight"
          style={
            {
              ...maskRadius,
              "--background-mask-x": "50%",
              "--background-mask-y": "50%",
            } as CSSProperties
          }
        />
      ) : null}
      {overlay ? (
        <div
          aria-hidden="true"
          className={cn(layerBase, overlayClass[overlay])}
          data-background-layer="overlay"
        />
      ) : null}
      {children}
    </div>
  );
}
