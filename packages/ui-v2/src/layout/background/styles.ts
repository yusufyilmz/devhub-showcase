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
    "bg-[linear-gradient(45deg,var(--background-ink)_25%,transparent_25%),linear-gradient(-45deg,var(--background-ink)_25%,transparent_25%),linear-gradient(45deg,transparent_75%,var(--background-ink)_75%),linear-gradient(-45deg,transparent_75%,var(--background-ink)_75%)] bg-size-[20px_20px] bg-position-[0_0,0_10px,10px_-10px,-10px_0px]",
  dots: "bg-[radial-gradient(circle_at_1px_1px,var(--background-ink)_1px,transparent_0)] bg-size-[20px_20px]",
  grid: "bg-[linear-gradient(var(--background-ink)_1px,transparent_1px),linear-gradient(90deg,var(--background-ink)_1px,transparent_1px)] bg-size-[24px_24px]",
  noise:
    "bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48ZmlsdGVyIGlkPSJub2lzZSI+PGZlVHVyYnVsZW5jZSBiYXNlRnJlcXVlbmN5PSIwLjkiIG51bU9jdGF2ZXM9IjQiIHN0aXRjaFRpbGVzPSJzdGl0Y2giLz48L2ZpbHRlcj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI25vaXNlKSIgb3BhY2l0eT0iMC4xIi8+PC9zdmc+')]",
  stripes:
    "bg-[repeating-linear-gradient(45deg,var(--background-ink),var(--background-ink)_10px,transparent_10px,transparent_20px)]",
  waves: "bg-[radial-gradient(ellipse_at_center,var(--background-ink)_0%,transparent_70%)]",
} as const satisfies Record<BackgroundPattern, string>;

export const overlayClass = {
  accent: "bg-[color-mix(in_oklab,var(--accent)_12%,transparent)]",
  gradient:
    "bg-linear-to-br from-[color-mix(in_oklab,var(--foreground)_10%,transparent)] to-transparent",
  medium: "bg-[color-mix(in_oklab,var(--foreground)_10%,transparent)]",
  primary: "bg-[color-mix(in_oklab,var(--primary)_12%,transparent)]",
  strong: "bg-[color-mix(in_oklab,var(--foreground)_20%,transparent)]",
  subtle: "bg-[color-mix(in_oklab,var(--foreground)_5%,transparent)]",
} as const satisfies Record<BackgroundOverlay, string>;

export const blurClass = {
  "2xl": "backdrop-blur-2xl",
  "3xl": "backdrop-blur-3xl",
  lg: "backdrop-blur-lg",
  md: "backdrop-blur-md",
  sm: "backdrop-blur-sm",
  xl: "backdrop-blur-xl",
} as const satisfies Record<BackgroundBlur, string>;

export const gridClass = {
  regular:
    "bg-[linear-gradient(var(--background-ink)_1px,transparent_1px),linear-gradient(90deg,var(--background-ink)_1px,transparent_1px)] bg-size-[24px_24px]",
  wide: "bg-[linear-gradient(var(--background-ink)_1px,transparent_1px),linear-gradient(90deg,var(--background-ink)_1px,transparent_1px)] bg-size-[48px_48px]",
} as const satisfies Record<BackgroundGrid, string>;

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

export const dotsPresets = {
  fine: { radius: 1, size: 16 },
  wide: { radius: 1.5, size: 24 },
} as const satisfies Record<BackgroundDots, BackgroundDotsOptions>;
export const gridPresets = {
  regular: { height: 24, thickness: 1, width: 24 },
  wide: { height: 48, thickness: 1, width: 48 },
} as const satisfies Record<BackgroundGrid, BackgroundGridOptions>;
export const linesPresets = {
  regular: { angle: 35, size: 16, thickness: 1 },
  wide: { angle: 35, size: 32, thickness: 1.5 },
} as const satisfies Record<BackgroundLines, BackgroundLinesOptions>;

/** The layers read their measurements from CSS variables, so presets and options share one class. */
export const dotsLayer =
  "bg-[radial-gradient(circle_at_var(--layer-radius)_var(--layer-radius),var(--layer-color,var(--background-ink))_var(--layer-radius),transparent_0)] bg-size-[var(--layer-size)_var(--layer-size)]";
export const gridLayer =
  "bg-[linear-gradient(var(--layer-color,var(--background-ink))_var(--layer-thickness),transparent_var(--layer-thickness)),linear-gradient(90deg,var(--layer-color,var(--background-ink))_var(--layer-thickness),transparent_var(--layer-thickness))] bg-size-[var(--layer-width)_var(--layer-height)]";
export const linesLayer =
  "bg-[repeating-linear-gradient(var(--layer-angle),var(--layer-color,var(--background-ink))_0_var(--layer-thickness),transparent_var(--layer-thickness)_var(--layer-size))]";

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
    "--layer-radius": px(options.radius ?? 1),
    "--layer-size": px(options.size ?? 16),
    ...tuning(options),
  } as CSSProperties;
}

export function gridStyle(value: BackgroundGrid | BackgroundGridOptions): CSSProperties {
  const options: BackgroundGridOptions = typeof value === "string" ? gridPresets[value] : value;
  return {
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
    ...tuning(options),
  } as CSSProperties;
}

export const animationClass = {
  bounce: "motion-bounce",
  float: "motion-float",
  glow: "motion-glow",
  ping: "motion-ping",
  pulse: "motion-pulse",
  spin: "motion-spin",
  wiggle: "motion-wiggle",
} as const satisfies Record<BackgroundAnimation, string>;

/** Decorative artwork for the Animation layer. The motion class decides whether it moves. */
export const animationArtwork =
  "bg-[radial-gradient(circle_at_50%_40%,color-mix(in_oklab,var(--primary)_26%,transparent),transparent_60%)]";

/** The mask shows its artwork inside a radial window. Alpha comes from the mask colour, not the theme. */
export const maskWindow =
  "[mask-image:radial-gradient(circle_at_var(--background-mask-x)_var(--background-mask-y),var(--foreground)_0,transparent_var(--background-mask-radius))] [-webkit-mask-image:radial-gradient(circle_at_var(--background-mask-x)_var(--background-mask-y),var(--foreground)_0,transparent_var(--background-mask-radius))]";

/** z-0 makes the root the stacking context without becoming a backdrop root, so the blur layer still sees the page behind. */
export const backgroundRoot = cva(`${ink} relative z-0 overflow-hidden`, {
  defaultVariants: { radius: "md", shadow: "none" },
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
