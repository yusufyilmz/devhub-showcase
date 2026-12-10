import { cva } from "class-variance-authority";

/** Every value below comes from the approved Figma Background variants. Excluded: Eclipse, Folded Light, Login Orbit and the hero recipes (artwork only). */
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
  cosmic: "bg-linear-to-br from-primary via-accent to-secondary",
  earth: "bg-linear-to-br from-warning via-destructive to-muted",
  fire: "bg-linear-to-br from-destructive via-warning to-warning",
  forest: "bg-linear-to-br from-success via-success to-primary",
  ice: "bg-linear-to-br from-info via-muted to-background",
  ocean: "bg-linear-to-br from-info via-info/80 to-primary",
  platform: "bg-(image:--platform-background-gradient)",
  primary: "bg-linear-to-br from-primary to-primary/80",
  rainbow: "bg-linear-to-r from-destructive via-warning to-success",
  secondary: "bg-linear-to-br from-secondary to-secondary/80",
  sky: "bg-linear-to-br from-info via-info to-primary",
  sunset: "bg-linear-to-br from-warning via-accent to-primary",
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

export const effectClass = {
  aurora:
    "bg-[radial-gradient(60%_50%_at_20%_20%,color-mix(in_oklab,var(--primary)_35%,transparent),transparent),radial-gradient(50%_45%_at_80%_30%,color-mix(in_oklab,var(--accent)_30%,transparent),transparent)]",
  grain:
    "bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48ZmlsdGVyIGlkPSJub2lzZSI+PGZlVHVyYnVsZW5jZSBiYXNlRnJlcXVlbmN5PSIwLjkiIG51bU9jdGF2ZXM9IjQiIHN0aXRjaFRpbGVzPSJzdGl0Y2giLz48L2ZpbHRlcj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI25vaXNlKSIgb3BhY2l0eT0iMC4xIi8+PC9zdmc+')]",
  grid: "bg-[linear-gradient(color-mix(in_oklab,currentColor_8%,transparent)_1px,transparent_1px),linear-gradient(90deg,color-mix(in_oklab,currentColor_8%,transparent)_1px,transparent_1px)] bg-size-[40px_40px]",
  mesh: "bg-[radial-gradient(40%_40%_at_0%_0%,color-mix(in_oklab,var(--primary)_30%,transparent),transparent),radial-gradient(40%_40%_at_100%_0%,color-mix(in_oklab,var(--secondary)_30%,transparent),transparent),radial-gradient(50%_50%_at_50%_100%,color-mix(in_oklab,var(--accent)_25%,transparent),transparent)]",
  "milky-way":
    "bg-[conic-gradient(from_200deg_at_60%_40%,transparent,color-mix(in_oklab,var(--foreground)_12%,transparent),transparent_40%)]",
  orbs: "bg-[radial-gradient(circle_at_25%_30%,color-mix(in_oklab,var(--primary)_28%,transparent)_0,transparent_30%),radial-gradient(circle_at_75%_70%,color-mix(in_oklab,var(--accent)_24%,transparent)_0,transparent_35%)]",
  spotlight:
    "bg-[radial-gradient(60%_50%_at_50%_0%,color-mix(in_oklab,var(--foreground)_10%,transparent),transparent)]",
  waves:
    "bg-[repeating-radial-gradient(ellipse_at_50%_120%,transparent_0_28px,color-mix(in_oklab,var(--primary)_14%,transparent)_29px_30px)]",
} as const satisfies Record<BackgroundEffect, string>;

export const imageClass = {
  blobs:
    "bg-[radial-gradient(circle_at_20%_30%,color-mix(in_oklab,currentColor_10%,transparent)_0,transparent_22%),radial-gradient(circle_at_80%_70%,color-mix(in_oklab,currentColor_8%,transparent)_0,transparent_26%)]",
  circuit:
    "bg-[linear-gradient(90deg,color-mix(in_oklab,currentColor_12%,transparent)_1px,transparent_1px),linear-gradient(color-mix(in_oklab,currentColor_12%,transparent)_1px,transparent_1px)] bg-size-[64px_48px]",
  constellation:
    "bg-[radial-gradient(circle_at_18%_22%,currentColor_1px,transparent_2px),radial-gradient(circle_at_64%_38%,currentColor_1px,transparent_2px),radial-gradient(circle_at_82%_78%,currentColor_1px,transparent_2px),radial-gradient(circle_at_34%_70%,currentColor_1px,transparent_2px)]",
  rings:
    "bg-[repeating-radial-gradient(circle_at_50%_50%,transparent_0_18px,color-mix(in_oklab,currentColor_12%,transparent)_19px_20px)]",
  topo: "bg-[repeating-radial-gradient(ellipse_at_30%_40%,transparent_0_16px,color-mix(in_oklab,currentColor_10%,transparent)_17px_18px)]",
  triangles:
    "bg-[linear-gradient(60deg,color-mix(in_oklab,currentColor_8%,transparent)_25%,transparent_25%),linear-gradient(-60deg,color-mix(in_oklab,currentColor_8%,transparent)_25%,transparent_25%)] bg-size-[40px_70px]",
} as const satisfies Record<BackgroundImage, string>;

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

export const dotsClass = {
  fine: "bg-[radial-gradient(circle_at_1px_1px,var(--background-ink)_1px,transparent_0)] bg-size-[16px_16px]",
  wide: "bg-[radial-gradient(circle_at_1.5px_1.5px,var(--background-ink)_1.5px,transparent_0)] bg-size-[24px_24px]",
} as const satisfies Record<BackgroundDots, string>;

export const gridClass = {
  regular:
    "bg-[linear-gradient(var(--background-ink)_1px,transparent_1px),linear-gradient(90deg,var(--background-ink)_1px,transparent_1px)] bg-size-[24px_24px]",
  wide: "bg-[linear-gradient(var(--background-ink)_1px,transparent_1px),linear-gradient(90deg,var(--background-ink)_1px,transparent_1px)] bg-size-[48px_48px]",
} as const satisfies Record<BackgroundGrid, string>;

export const linesClass = {
  regular: "bg-[repeating-linear-gradient(35deg,var(--background-ink)_0_1px,transparent_1px_16px)]",
  wide: "bg-[repeating-linear-gradient(35deg,var(--background-ink)_0_1.5px,transparent_1.5px_32px)]",
} as const satisfies Record<BackgroundLines, string>;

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
export const layerBase = "pointer-events-none absolute inset-0 -z-10";
