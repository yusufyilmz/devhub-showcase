import { cva } from "class-variance-authority";

export const backgroundVariants = cva(
  "relative overflow-hidden [--pattern-ink:color-mix(in_srgb,currentColor_9%,transparent)]",
  {
    defaultVariants: {
      animation: "none",
      blur: "none",
      gradient: "none",
      radius: "md",
      shadow: "none",
      variant: "default",
    },
    variants: {
      animation: {
        bounce: "motion-safe:animate-bounce [animation-delay:150ms]",
        float: "motion-safe:animate-[background-float_3s_ease-in-out_1]",
        glow: "motion-safe:animate-[background-glow_2.4s_ease-in-out_1]",
        none: "",
        ping: "motion-safe:animate-ping",
        pulse: "motion-safe:animate-pulse",
        spin: "motion-safe:animate-spin",
        wiggle: "motion-safe:animate-[background-wiggle_700ms_ease-in-out_1]",
      },
      blur: {
        "2xl": "backdrop-blur-2xl",
        "3xl": "backdrop-blur-3xl",
        lg: "backdrop-blur-lg",
        md: "backdrop-blur-md",
        none: "",
        sm: "backdrop-blur-sm",
        xl: "backdrop-blur-xl",
      },
      gradient: {
        accent: "bg-linear-to-br from-accent to-accent/80",
        cosmic: "bg-linear-to-br from-purple-400 via-pink-500 to-red-500",
        earth: "bg-linear-to-br from-yellow-400 via-orange-500 to-red-500",
        fire: "bg-linear-to-br from-red-400 via-orange-500 to-yellow-500",
        forest: "bg-linear-to-br from-green-400 via-green-500 to-green-600",
        ice: "bg-linear-to-br from-cyan-400 via-blue-500 to-indigo-600",
        none: "",
        ocean: "bg-linear-to-br from-blue-400 via-blue-500 to-blue-600",
        platform: "bg-[image:var(--platform-background-gradient)]",
        primary: "bg-linear-to-br from-primary to-primary/80",
        rainbow: "bg-linear-to-r from-red-500 via-yellow-500 to-green-500",
        secondary: "bg-linear-to-br from-secondary to-secondary/80",
        sky: "bg-linear-to-br from-sky-400 via-blue-500 to-indigo-600",
        sunset: "bg-linear-to-br from-orange-400 via-pink-500 to-purple-600",
      },
      radius: {
        "2xl": "rounded-[var(--radius-2xl)]",
        full: "rounded-[var(--radius-full)]",
        lg: "rounded-[var(--radius-lg)]",
        md: "rounded-[var(--radius-m)]",
        none: "rounded-none",
        sm: "rounded-[var(--radius-s)]",
        xl: "rounded-[var(--radius-xl)]",
      },
      shadow: {
        "2xl": "shadow-2xl",
        inner: "shadow-inner",
        lg: "shadow-lg",
        md: "shadow-md",
        none: "shadow-none",
        sm: "shadow-sm",
        xl: "shadow-xl",
        xs: "shadow-xs",
      },
      variant: {
        accent: "bg-accent text-accent-foreground",
        card: "bg-card text-card-foreground",
        default: "bg-background",
        destructive: "bg-destructive text-destructive-foreground",
        info: "bg-info text-info-foreground",
        muted: "bg-muted text-muted-foreground",
        popover: "bg-popover text-popover-foreground",
        primary: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground",
        success: "bg-success text-success-foreground",
        transparent: "bg-transparent",
        warning: "bg-warning text-warning-foreground",
      },
    },
  },
);

export const backgroundOverlays = {
  accent: "bg-accent/10",
  gradient: "bg-linear-to-br from-black/10 to-transparent",
  medium: "bg-black/10",
  none: "",
  primary: "bg-primary/10",
  strong: "bg-black/20",
  subtle: "bg-black/5",
} as const;

export const backgroundPatterns = {
  diagonal:
    "bg-[linear-gradient(45deg,_var(--pattern-ink)_25%,_transparent_25%),_linear-gradient(-45deg,_var(--pattern-ink)_25%,_transparent_25%),_linear-gradient(45deg,_transparent_75%,_var(--pattern-ink)_75%),_linear-gradient(-45deg,_transparent_75%,_var(--pattern-ink)_75%)] bg-[length:20px_20px] bg-[position:0_0,0_10px,10px_-10px,-10px_0px]",
  dots: "bg-[radial-gradient(circle_at_1px_1px,_var(--pattern-ink)_1px,_transparent_0)] bg-[length:20px_20px]",
  grid: "bg-[linear-gradient(var(--pattern-ink)_1px,_transparent_1px),_linear-gradient(90deg,_var(--pattern-ink)_1px,_transparent_1px)] bg-[length:20px_20px]",
  noise:
    "bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48ZmlsdGVyIGlkPSJub2lzZSI+PGZlVHVyYnVsZW5jZSBiYXNlRnJlcXVlbmN5PSIwLjkiIG51bU9jdGF2ZXM9IjQiIHN0aXRjaFRpbGVzPSJzdGl0Y2giLz48L2ZpbHRlcj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI25vaXNlKSIgb3BhY2l0eT0iMC4xIi8+PC9zdmc+')]",
  none: "",
  stripes:
    "bg-[repeating-linear-gradient(45deg,_var(--pattern-ink),_var(--pattern-ink)_10px,_transparent_10px,_transparent_20px)]",
  waves: "bg-[radial-gradient(ellipse_at_center,_var(--pattern-ink)_0%,_transparent_70%)]",
} as const;
