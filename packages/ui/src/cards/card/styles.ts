import type { CSSProperties } from "react";

import { cn } from "cn";

import { cardBaseStyles, contentCardVariants, revealCardBaseClassName } from "../styles";
import type {
  AccentConfig,
  CardAppearance,
  CardMode,
  CardPattern,
  CardVariant,
  ContentOptions,
} from "./types";

export const cardV2Styles = {
  animated:
    "motion-safe:data-[animated=true]:animate-[card-entrance_var(--transition-medium)_var(--easing-standard)_both]",
  float: "motion-safe:animate-float",
  glow: "hover:shadow-sm hover:shadow-primary/20 hover:brightness-105",
  overlay:
    "group/image isolate aspect-video w-full max-w-[512px] justify-end overflow-hidden [--pattern-ink:color-mix(in_srgb,currentColor_12%,transparent)] p-md",
  project: "flex w-full flex-col gap-md",
  pulse: "motion-safe:animate-pulse",
  spotlight:
    "group/spotlight isolate [--pattern-ink:color-mix(in_srgb,currentColor_12%,transparent)]",
  text: "w-full max-w-sm",
  tilt: "motion-safe:[@media(hover:hover)_and_(pointer:fine)]:data-[tilt=true]:hover:[transform:perspective(900px)_rotateX(3deg)_rotateY(-3deg)] motion-safe:[@media(hover:hover)_and_(pointer:fine)]:data-[tilt=true]:focus-within:[transform:perspective(900px)_rotateX(3deg)_rotateY(-3deg)]",
  tools: "group/tools flex w-full max-w-sm flex-col gap-md p-md",
} as const;

type SurfaceClassOptions = {
  allowOverflow?: boolean;
  animated?: boolean;
  appearance?: CardAppearance;
  className?: string;
  content?: ContentOptions;
  float?: boolean;
  glow?: boolean;
  hover: boolean;
  mode: CardMode;
  pulse?: boolean;
  revealClassName?: string;
  spotlight?: boolean;
  stack: boolean;
  tilt?: boolean;
  variant?: CardVariant;
};

export function cardSurfaceClassName(options: SurfaceClassOptions) {
  return cn(
    cardBaseStyles.cardBase,
    options.hover && cardBaseStyles.lift,
    options.stack && cardBaseStyles.cardBase2,
    options.animated && cardV2Styles.animated,
    options.tilt && cardV2Styles.tilt,
    options.float && cardV2Styles.float,
    options.pulse && cardV2Styles.pulse,
    options.glow && cardV2Styles.glow,
    options.allowOverflow ? "overflow-visible" : "overflow-hidden",
    options.spotlight && cardV2Styles.spotlight,
    variantFill(options.variant, options.mode),
    appearanceFill(options.appearance),
    modeClass(options),
    options.className,
    options.revealClassName,
  );
}

const appearanceFills: Record<CardAppearance, string> = {
  default: "bg-card",
  header: "bg-gradient-to-b from-primary/40 to-card",
  muted: "bg-gradient-to-br from-foreground/15 to-muted",
  none: "border-dashed bg-transparent",
  subtle: "bg-gradient-to-br from-accent/55 to-card",
};

const variantFills: Record<CardVariant, string> = {
  default: "bg-card shadow-none",
  elevated: "bg-card shadow-lg",
  ghost: "border-transparent bg-transparent shadow-none inset-shadow-none",
  glass: "border-border/40 bg-card/30 shadow-lg backdrop-blur-xl",
  gradient: "bg-gradient-to-br from-primary/35 via-card to-accent/40",
  outline: "border-border bg-transparent shadow-none inset-shadow-none",
  subtle: "border-border/50 bg-muted shadow-none",
};

function appearanceFill(appearance: CardAppearance | undefined) {
  if (!appearance) return undefined;
  return appearanceFills[appearance];
}

function variantFill(variant: CardVariant | undefined, mode: CardMode) {
  if (!variant || mode === "content") return undefined;
  return variantFills[variant];
}

function modeClass(options: SurfaceClassOptions) {
  if (options.mode === "reveal") return revealCardBaseClassName();
  if (options.mode === "overlay") return cardV2Styles.overlay;
  if (options.mode === "project") return cardV2Styles.project;
  if (options.mode === "tools") return cardV2Styles.tools;
  if (options.mode === "text") return cardV2Styles.text;
  if (options.mode === "content" && options.content) {
    return cn(
      contentCardVariants({
        layout: options.content.layout,
        size: options.content.size,
        variant: options.content.variant,
      }),
      options.content.backgroundImage ? undefined : "min-h-0",
    );
  }
  return undefined;
}

export function accentStyle(accent: AccentConfig, duration: number): CSSProperties {
  const position = accent.position ?? "top";
  const size = `${accent.size ?? accent.height ?? 4}px`;
  const base: CSSProperties = {
    background:
      accent.gradient ??
      "linear-gradient(120deg, var(--primary) 0%, var(--secondary) 50%, var(--accent) 100%)",
    transitionDuration: `${duration}ms`,
  };
  if (position === "bottom") return { ...base, bottom: 0, height: size, left: 0, right: 0 };
  if (position === "left") return { ...base, bottom: 0, left: 0, top: 0, width: size };
  if (position === "right") return { ...base, bottom: 0, right: 0, top: 0, width: size };
  return { ...base, height: size, left: 0, right: 0, top: 0 };
}

export function patternImage(pattern: CardPattern) {
  if (pattern === "dots") {
    return "radial-gradient(circle at 1px 1px, var(--muted-foreground) 1px, transparent 0)";
  }
  return "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)";
}
