import type { ComponentProps, ReactNode } from "react";

import type { SurfaceEffectProps } from "../../effects/surface/types";
import type {
  backgroundAnimations,
  backgroundBlurs,
  backgroundColorTokens,
  backgroundCustomGradientTypes,
  backgroundDots,
  backgroundEffects,
  backgroundGradients,
  backgroundGrids,
  backgroundImages,
  backgroundLines,
  backgroundMasks,
  backgroundOverlays,
  backgroundPatterns,
  backgroundSurfaces,
} from "./styles";

export type BackgroundSurface = (typeof backgroundSurfaces)[number];
export type BackgroundGradient = (typeof backgroundGradients)[number];
export type BackgroundPattern = (typeof backgroundPatterns)[number];
export type BackgroundEffect = (typeof backgroundEffects)[number];
export type BackgroundImage = (typeof backgroundImages)[number];
export type BackgroundOverlay = (typeof backgroundOverlays)[number];
export type BackgroundBlur = (typeof backgroundBlurs)[number];
export type BackgroundDots = (typeof backgroundDots)[number];
export type BackgroundGrid = (typeof backgroundGrids)[number];
export type BackgroundLines = (typeof backgroundLines)[number];
export type BackgroundMask = (typeof backgroundMasks)[number];
export type BackgroundAnimation = (typeof backgroundAnimations)[number];
export type BackgroundColorToken = (typeof backgroundColorTokens)[number];
export type BackgroundCustomGradientType = (typeof backgroundCustomGradientTypes)[number];

/** Optional tuning shared by the dots, grid and lines layers. */
export type LayerTuning = {
  /** Layer opacity from 0 to 1. */
  opacity?: number;
  /** Colour role for the marks. Defaults to a soft tint of the text colour. */
  color?: BackgroundColorToken;
};

/** Sizes are CSS pixels. */
export type BackgroundDotsOptions = LayerTuning & { size?: number; radius?: number };
export type BackgroundGridOptions = LayerTuning & {
  width?: number;
  height?: number;
  thickness?: number;
};
export type BackgroundLinesOptions = LayerTuning & {
  angle?: number;
  size?: number;
  thickness?: number;
};
/** Position and radius are percentages. `cursor` makes the window follow the mouse. */
export type BackgroundMaskOptions = {
  cursor?: boolean;
  x?: number;
  y?: number;
  radius?: number;
};

/** A structured gradient. Colours are semantic roles, so the theme decides the hue. */
export type BackgroundCustomGradient = {
  type: BackgroundCustomGradientType;
  /** Set false to hide this layer without losing its parameters. */
  display?: boolean;
  /** Optional painted area as percentages of the layer, without tiling. */
  width?: number;
  height?: number;
  /** Layer opacity from 0 to 1, independent of the other layers and text. */
  opacity?: number;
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
  BackgroundGradientChoice &
  SurfaceEffectProps & {
    children?: ReactNode;
    /** Decorative icon at the centre of orbit-beam. Hidden on narrow screens. */
    orbitIcon?: ReactNode;
    /** Solid fill and matching text colour. Default: `default`. */
    surface?: BackgroundSurface;
    pattern?: BackgroundPattern;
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
    /** Rises into view the first time it is scrolled to. */
    reveal?: boolean;
    /** The decorative layers move slower than the content while scrolling. */
    parallax?: boolean;
    /** A reading progress bar above the surface. */
    scrollProgress?: boolean;
    /** A back-to-top button. With `scrollButton` it is the same button, on the last section. */
    scrollToTop?: boolean;
    /** Section ids for a floating next-section button. */
    scrollButton?: readonly string[];
  };
