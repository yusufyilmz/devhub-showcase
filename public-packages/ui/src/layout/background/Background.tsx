import "../../effects/background/background.css";

import type { CSSProperties } from "react";

import { CursorSpotlight } from "../../effects/background/CursorSpotlight";
import { EffectLayer, ImageLayer } from "../../effects/background/EffectLayers";
import { ScrollMotion } from "../../effects/background/ScrollMotion";
import { ScrollButton } from "../../effects/scroll-button";
import { ScrollProgress } from "../../effects/scroll-progress";
import { ScrollToTop } from "../../effects/scroll-to-top";
import { LightingLayer } from "../../effects/surface/LightingLayer";
import { resolveSurface, surfaceAttributes } from "../../effects/surface/surface";
import type { SurfaceMaterial } from "../../effects/surface/types";
import { cn } from "../../styles/cn";
import {
  animationArtwork,
  animationClass,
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
import type {
  BackgroundColorToken,
  BackgroundCustomGradient,
  BackgroundMaskOptions,
  BackgroundProps,
} from "./types";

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
  if (customGradient.display === false) return null;
  const spotlight = customGradient.type === "spotlight-preview";
  const { width, height, opacity, x, y } = customGradient;
  const sized = width != null || height != null;
  const customStyle: CSSProperties = {
    backgroundImage: customGradientImage(customGradient),
    backgroundPosition: sized ? `${clampPercent(x, 50)}% ${clampPercent(y, 50)}%` : undefined,
    backgroundRepeat: sized ? "no-repeat" : undefined,
    backgroundSize: sized
      ? `${clampPercent(width, 100)}% ${clampPercent(height, 100)}%`
      : undefined,
    maskImage: spotlight
      ? `radial-gradient(ellipse 80% 80% at ${clampPercent(customGradient.x, 50)}% ${clampPercent(customGradient.y, 30)}%, black, transparent)`
      : undefined,
    opacity: opacity == null ? undefined : Math.max(0, Math.min(1, opacity)),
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

/** A material is the surface itself, so no fill layer covers it. */
function FillLayer({
  material,
  surface,
}: {
  material: SurfaceMaterial;
  surface: NonNullable<BackgroundProps["surface"]>;
}) {
  if (material !== "none") return null;
  return (
    <div aria-hidden="true" className={cn(layerBase, surfaceFill[surface])} data-layer="surface" />
  );
}

type DecorativeLayersProps = Pick<
  BackgroundProps,
  "animation" | "customGradient" | "dots" | "grid" | "image" | "lines" | "orbitIcon" | "pattern"
> & {
  atmosphere: Exclude<BackgroundProps["effect"], "none">;
  lighting: ReturnType<typeof resolveSurface>["lighting"];
};

/** The artwork between the surface fill and the pointer and overlay layers. */
function DecorativeLayers({
  animation,
  atmosphere,
  customGradient,
  dots,
  grid,
  image,
  lighting,
  lines,
  orbitIcon,
  pattern,
}: DecorativeLayersProps) {
  return (
    <>
      {atmosphere ? <EffectLayer effect={atmosphere} orbitIcon={orbitIcon} /> : null}
      <LightingLayer data-layer="lighting" lighting={lighting} />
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
    </>
  );
}

/** The scroll controls sit beside the surface, which clips its own content and may be transformed. */
function WithScrollControls({
  children,
  scrollButton,
  scrollProgress,
  scrollToTop,
}: Pick<BackgroundProps, "children" | "scrollButton" | "scrollProgress" | "scrollToTop">) {
  return (
    <>
      {scrollProgress ? <ScrollProgress /> : null}
      {children}
      {scrollButton ? <ScrollButton backToTop={scrollToTop} sectionIds={scrollButton} /> : null}
      {scrollToTop && !scrollButton ? <ScrollToTop /> : null}
    </>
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
  composition,
  lighting,
  material,
  borderEffect,
  image,
  overlay,
  blur,
  dots,
  grid,
  lines,
  orbitIcon,
  mask,
  animation,
  radius = radiusDefault,
  shadow = "none",
  reveal = false,
  parallax = false,
  scrollProgress = false,
  scrollToTop = false,
  scrollButton,
  ...props
}: BackgroundProps) {
  const gradientClassName = gradient ? gradientClass[gradient] : undefined;
  const maskOptions: BackgroundMaskOptions | undefined =
    mask === "cursor-spotlight" ? { cursor: true } : mask === "fixed-spotlight" ? {} : mask;
  const maskX = `${clampPercent(maskOptions?.x, 50)}%`;
  const maskY = `${clampPercent(maskOptions?.y, 50)}%`;
  const maskRadius = `${clampPercent(maskOptions?.radius, 35)}%`;
  const effects = resolveSurface({ borderEffect, composition, effect, lighting, material });
  const atmosphere = effects.effect === "none" ? undefined : effects.effect;

  const layers = (
    <DecorativeLayers
      animation={animation}
      atmosphere={atmosphere}
      customGradient={customGradient}
      dots={dots}
      grid={grid}
      image={image}
      lighting={effects.lighting}
      lines={lines}
      orbitIcon={orbitIcon}
      pattern={pattern}
    />
  );
  const surfaceElement = (
    <div
      className={cn(backgroundRoot({ radius, shadow }), surfaceText[surface], className)}
      data-background-animation={animation}
      data-effect={atmosphere}
      data-image={image}
      data-overlay={overlay}
      data-pattern={pattern}
      data-reveal={reveal ? "" : undefined}
      data-slot="background"
      data-surface={surface}
      style={style}
      {...surfaceAttributes(effects)}
      {...props}
    >
      {blur ? (
        <div aria-hidden="true" className={cn(layerBase, blurClass[blur])} data-layer="blur" />
      ) : null}
      <FillLayer material={effects.material} surface={surface} />
      {gradientClassName ? (
        <div
          aria-hidden="true"
          className={cn(layerBase, gradientClassName)}
          data-layer="gradient"
        />
      ) : null}
      {parallax ? (
        <div aria-hidden="true" className={layerBase} data-parallax="">
          {layers}
        </div>
      ) : (
        layers
      )}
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
      {parallax || reveal ? <ScrollMotion parallax={parallax} reveal={reveal} /> : null}
    </div>
  );

  return (
    <WithScrollControls
      scrollButton={scrollButton}
      scrollProgress={scrollProgress}
      scrollToTop={scrollToTop}
    >
      {surfaceElement}
    </WithScrollControls>
  );
}
