import "./background.css";

import type { ComponentProps, CSSProperties, ReactNode } from "react";

import { cn } from "../../theme/cn";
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
  gridLayer,
  gridStyle,
  layerBase,
  linesLayer,
  linesStyle,
  maskGrid,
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
  /** Optional second colour. Omit for the single-colour Figma wash. */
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

const radiusDefault = "lg";
const colorVar = (token: BackgroundColorToken | undefined, fallback: BackgroundColorToken) =>
  `var(--${token ?? fallback})`;

function clampPercent(value: number | undefined, fallback: number) {
  const number = value ?? fallback;
  return Math.min(100, Math.max(0, number));
}

/** Builds the gradient image from theme variables only. */
export function customGradientImage(gradient: BackgroundCustomGradient) {
  const from = colorVar(gradient.from, "primary");
  const wash = `color-mix(in oklab, ${from} 36%, transparent)`;
  const radial = gradient.type === "radial";
  const x = clampPercent(gradient.x, radial ? 25 : 50);
  const y = clampPercent(gradient.y, radial ? 0 : 20);

  if (gradient.type === "linear") {
    const colors = gradient.to ? `${from}, var(--${gradient.to})` : `${wash}, transparent`;
    return `linear-gradient(${gradient.angle ?? 135}deg, ${colors})`;
  }
  if (radial) return `radial-gradient(ellipse 70% 100% at ${x}% ${y}%, ${wash}, transparent)`;

  const center = gradient.type === "spotlight-preview" ? "50% 20%" : `${x}% ${y}%`;
  const base = `radial-gradient(ellipse 75% 95% at ${center}, ${wash}, transparent)`;
  if (gradient.type === "layered-radial" && gradient.to) {
    return `${base}, radial-gradient(circle at ${100 - x}% 100%, color-mix(in oklab, var(--${gradient.to}) 35%, transparent), transparent 55%)`;
  }
  return base;
}

function CustomGradientLayer({ customGradient }: { customGradient: BackgroundCustomGradient }) {
  const spotlight = customGradient.type === "spotlight-preview";
  const customStyle: CSSProperties = {
    backgroundImage: customGradientImage(customGradient),
    maskImage: spotlight
      ? `radial-gradient(ellipse 80% 80% at ${clampPercent(customGradient.x, 50)}% ${clampPercent(customGradient.y, 30)}%, black, transparent)`
      : undefined,
  };
  return (
    <div aria-hidden="true" className={layerBase} data-layer="custom-gradient" style={customStyle}>
      {spotlight && (
        <>
          <div className={cn(layerBase, gridLayer)} style={gridStyle("wide")} />
          <div className={cn(layerBase, linesLayer)} style={linesStyle("wide")} />
          <div className={cn(layerBase, dotsLayer)} style={dotsStyle("wide")} />
        </>
      )}
    </div>
  );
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
  const maskOptions: BackgroundMaskOptions | undefined =
    mask === "cursor-spotlight" ? { cursor: true } : mask === "fixed-spotlight" ? {} : mask;
  const maskX = `${clampPercent(maskOptions?.x, 50)}%`;
  const maskY = `${clampPercent(maskOptions?.y, 50)}%`;
  const maskRadius = `${clampPercent(maskOptions?.radius, 35)}%`;

  return (
    <div
      className={cn(backgroundRoot({ radius, shadow }), surfaceText[surface], className)}
      data-background-animation={animation}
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
      {customGradient ? <CustomGradientLayer customGradient={customGradient} /> : null}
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
          className={cn(layerBase, maskGrid, maskWindow)}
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
