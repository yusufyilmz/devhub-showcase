import type { CSSProperties } from "react";

import { cva } from "class-variance-authority";

/** Every value below comes from the approved Figma Background variants. Excluded: Eclipse, Folded Light and the hero recipes (artwork only). */
export const backgroundSurfaces = [
  "default",
  "primary",
  "secondary",
  "accent",
  "card",
  "muted",
  "destructive",
  "success",
  "warning",
  "info",
  "popover",
  "transparent",
] as const;

export const backgroundGradients = [
  "cosmic",
  "primary",
  "secondary",
  "accent",
  "rainbow",
  "sunset",
  "ocean",
  "forest",
  "fire",
  "ice",
  "earth",
  "sky",
  "platform",
] as const;

export const backgroundPatterns = [
  "noise",
  "dots",
  "grid",
  "diagonal",
  "stripes",
  "waves",
] as const;

export const backgroundEffects = [
  "aurora",
  "mesh",
  "orbs",
  "grid",
  "spotlight",
  "waves",
  "grain",
  "milky-way",
  "platform",
  "login-orbit",
] as const;

export const backgroundImages = [
  "blobs",
  "topo",
  "constellation",
  "triangles",
  "circuit",
  "rings",
] as const;

export const backgroundOverlays = [
  "gradient",
  "subtle",
  "medium",
  "strong",
  "primary",
  "accent",
] as const;

export const backgroundBlurs = ["sm", "md", "lg", "xl", "2xl", "3xl"] as const;

export const backgroundDots = ["fine", "wide"] as const;
export const backgroundGrids = ["regular", "wide"] as const;
export const backgroundLines = ["regular", "wide"] as const;
export const backgroundMasks = ["fixed-spotlight", "cursor-spotlight"] as const;
export const backgroundAnimations = [
  "float",
  "pulse",
  "glow",
  "spin",
  "bounce",
  "ping",
  "wiggle",
] as const;

export const backgroundCustomGradientTypes = [
  "radial",
  "linear",
  "layered-radial",
  "spotlight-preview",
] as const;

/** Semantic colour roles only; no literal colours reach the DOM. */
export const backgroundColorTokens = [
  "primary",
  "secondary",
  "accent",
  "muted",
  "info",
  "success",
  "warning",
  "destructive",
  "foreground",
  "background",
] as const;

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

export const surfaceFill = {
  accent: "bg-accent",
  card: "bg-card",
  default: "bg-background",
  destructive: "bg-destructive",
  info: "bg-info",
  muted: "bg-muted",
  popover: "bg-popover",
  primary: "bg-primary",
  secondary: "bg-secondary",
  success: "bg-success",
  transparent: "bg-transparent",
  warning: "bg-warning",
} as const satisfies Record<BackgroundSurface, string>;

export const surfaceText = {
  accent: "text-accent-foreground",
  card: "text-card-foreground",
  default: "text-foreground",
  destructive: "text-destructive-foreground",
  info: "text-info-foreground",
  muted: "text-muted-foreground",
  popover: "text-popover-foreground",
  primary: "text-primary-foreground",
  secondary: "text-secondary-foreground",
  success: "text-success-foreground",
  transparent: "text-foreground",
  warning: "text-warning-foreground",
} as const satisfies Record<BackgroundSurface, string>;

export const gradientClass = {
  accent: "bg-linear-to-br from-accent to-accent/80",
  cosmic: "bg-linear-to-br from-purple-400 via-pink-500 to-red-500",
  earth: "bg-linear-to-br from-yellow-400 via-orange-500 to-red-500",
  fire: "bg-linear-to-br from-red-400 via-orange-500 to-yellow-500",
  forest: "bg-linear-to-br from-green-400 via-green-500 to-green-600",
  ice: "bg-linear-to-br from-cyan-400 via-blue-500 to-indigo-600",
  ocean: "bg-linear-to-br from-blue-400 via-blue-500 to-blue-600",
  platform: "bg-(image:--platform-background-gradient)",
  primary: "bg-linear-to-br from-primary to-primary/80",
  rainbow: "bg-linear-to-r from-red-500 via-yellow-500 to-green-500",
  secondary: "bg-linear-to-br from-secondary to-secondary/80",
  sky: "bg-linear-to-br from-sky-400 via-blue-500 to-indigo-600",
  sunset: "bg-linear-to-br from-orange-400 via-pink-500 to-purple-600",
} as const satisfies Record<BackgroundGradient, string>;

/** Ink follows the text colour at low opacity, so patterns stay theme-aware. */
const ink = "[--background-ink:color-mix(in_oklab,currentColor_12%,transparent)]";

export const patternClass = {
  diagonal:
    "opacity-[0.09] bg-[conic-gradient(from_45deg,var(--foreground)_25%,transparent_25%_50%,var(--foreground)_50%_75%,transparent_75%)] bg-size-[20px_20px]",
  dots: "opacity-[0.09] bg-[radial-gradient(circle_at_1px_1px,var(--foreground)_1px,transparent_0)] bg-size-[20px_20px]",
  grid: "opacity-[0.09] bg-[linear-gradient(var(--foreground)_1px,transparent_1px),linear-gradient(90deg,var(--foreground)_1px,transparent_1px)] bg-size-[20px_20px]",
  noise:
    "bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48ZmlsdGVyIGlkPSJub2lzZSI+PGZlVHVyYnVsZW5jZSBiYXNlRnJlcXVlbmN5PSIwLjkiIG51bU9jdGF2ZXM9IjQiIHN0aXRjaFRpbGVzPSJzdGl0Y2giLz48L2ZpbHRlcj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI25vaXNlKSIgb3BhY2l0eT0iMC4xIi8+PC9zdmc+')]",
  stripes:
    "opacity-[0.09] bg-[repeating-linear-gradient(45deg,var(--foreground),var(--foreground)_10px,transparent_10px,transparent_20px)]",
  waves:
    "opacity-[0.09] bg-[radial-gradient(ellipse_50%_50%_at_center,var(--foreground)_0%,transparent_70%)]",
} as const satisfies Record<BackgroundPattern, string>;

export const overlayClass = {
  accent: "bg-accent/10",
  gradient: "bg-linear-to-br from-black/10 to-transparent",
  medium: "bg-black/10",
  primary: "bg-primary/10",
  strong: "bg-black/20",
  subtle: "bg-black/5",
} as const satisfies Record<BackgroundOverlay, string>;

export const blurClass = {
  "2xl": "backdrop-blur-2xl",
  "3xl": "backdrop-blur-3xl",
  lg: "backdrop-blur-lg",
  md: "backdrop-blur-md",
  sm: "backdrop-blur-sm",
  xl: "backdrop-blur-xl",
} as const satisfies Record<BackgroundBlur, string>;

/** Mask instances scale the 400 × 200 regular grid with their artwork. */
export const maskGrid = "background-v2-grid background-v2-mask-grid opacity-[0.14]";

/** Optional tuning shared by the dots, grid and lines layers. */
type LayerTuning = {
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

// The masters add a centered 1px stroke to 3px dots and 1px filled paths.
export const dotsPresets = {
  fine: { color: "foreground", opacity: 0.2, radius: 2, size: 18 },
  wide: { color: "foreground", opacity: 0.13, radius: 2, size: 24 },
} as const satisfies Record<BackgroundDots, BackgroundDotsOptions>;
export const gridPresets = {
  regular: { color: "foreground", height: 24, opacity: 0.14, thickness: 2, width: 36 },
  wide: { color: "foreground", height: 72, opacity: 0.07, thickness: 2, width: 72 },
} as const satisfies Record<BackgroundGrid, BackgroundGridOptions>;
export const linesPresets = {
  regular: { angle: 35, color: "foreground", opacity: 0.14, size: 14, thickness: 2 },
  wide: { angle: 35, color: "foreground", opacity: 0.049, size: 18, thickness: 2 },
} as const satisfies Record<BackgroundLines, BackgroundLinesOptions>;

/** The layers read their measurements from CSS variables, so presets and options share one class. */
export const dotsLayer = "background-v2-dots";
export const gridLayer = "background-v2-grid";
export const linesLayer = "background-v2-lines";

const px = (value: number) => `${value}px`;

function tuning({ color, opacity }: LayerTuning) {
  return {
    ...(color ? { "--layer-color": `var(--${color})` } : undefined),
    ...(opacity === undefined ? undefined : { opacity: Math.min(1, Math.max(0, opacity)) }),
  };
}

/** Inline style for a dots layer, from a preset name or options. */
export function dotsStyle(value: BackgroundDots | BackgroundDotsOptions): CSSProperties {
  const options: BackgroundDotsOptions = typeof value === "string" ? dotsPresets[value] : value;
  return {
    "--dot-edge": typeof value === "string" ? "0.5px" : "0px",
    "--layer-radius": px(options.radius ?? 1),
    "--layer-size": px(options.size ?? 16),
    ...tuning(options),
  } as CSSProperties;
}

export function gridStyle(value: BackgroundGrid | BackgroundGridOptions): CSSProperties {
  const options: BackgroundGridOptions = typeof value === "string" ? gridPresets[value] : value;
  return {
    "--grid-edge": typeof value === "string" ? "1px" : "0px",
    "--layer-height": px(options.height ?? options.width ?? 24),
    "--layer-thickness": px(options.thickness ?? 1),
    "--layer-width": px(options.width ?? options.height ?? 24),
    ...tuning(options),
  } as CSSProperties;
}

export function linesStyle(value: BackgroundLines | BackgroundLinesOptions): CSSProperties {
  const options: BackgroundLinesOptions = typeof value === "string" ? linesPresets[value] : value;
  return {
    "--layer-angle": `${options.angle ?? 35}deg`,
    "--layer-size": px(options.size ?? 16),
    "--layer-thickness": px(options.thickness ?? 1),
    "--line-edge": typeof value === "string" ? "1px" : "0px",
    // The first vector starts at (−547.234, −90.192) on both 400 × 200 masters.
    // Projected onto the 35° gradient from the bottom left, the fill starts at −76.17px.
    "--line-start": typeof value === "string" ? "-77.17px" : "0px",
    ...tuning(options),
  } as CSSProperties;
}

export const animationClass = {
  bounce: "background-v2-bounce",
  float: "motion-float",
  glow: "background-v2-glow",
  ping: "background-v2-ping",
  pulse: "motion-pulse",
  spin: "motion-spin",
  wiggle: "background-v2-wiggle",
} as const satisfies Record<BackgroundAnimation, string>;

/** Decorative artwork for the Animation layer. The motion class decides whether it moves. */
export const animationArtwork = "background-v2-artwork";

/** The mask shows its artwork inside a radial window. Alpha comes from the mask colour, not the theme. */
export const maskWindow =
  "[mask-image:radial-gradient(circle_at_var(--background-mask-x)_var(--background-mask-y),var(--foreground)_0,transparent_var(--background-mask-radius))] [-webkit-mask-image:radial-gradient(circle_at_var(--background-mask-x)_var(--background-mask-y),var(--foreground)_0,transparent_var(--background-mask-radius))]";

/** z-0 makes the root the stacking context without becoming a backdrop root, so the blur layer still sees the page behind. */
export const backgroundRoot = cva(`${ink} relative z-0 overflow-hidden`, {
  defaultVariants: { radius: "lg", shadow: "none" },
  variants: {
    radius: {
      "2xl": "rounded-2xl",
      full: "rounded-full",
      lg: "rounded-lg",
      md: "rounded-md",
      none: "rounded-none",
      sm: "rounded-sm",
      xl: "rounded-xl",
    },
    shadow: {
      lg: "shadow-lg",
      md: "shadow-md",
      none: "shadow-none",
      sm: "shadow-sm",
      xs: "shadow-xs",
    },
  },
});

/** Every decorative layer: behind the foreground, never catching the pointer or the accessibility tree. */
export const layerBase = "pointer-events-none absolute inset-0 -z-10 rounded-[inherit]";
