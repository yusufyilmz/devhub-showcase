import { cva, type VariantProps } from "class-variance-authority";

export const cardVariants = cva(
  "relative flex min-w-0 flex-col rounded-xl border text-card-foreground motion-safe:transition-[background-color,box-shadow,border-color,filter,translate,scale,transform] motion-safe:duration-[calc(var(--transition-fast)*var(--motion-scale,1))]",
  {
    defaultVariants: { layout: "stack", type: "default" },
    variants: {
      layout: {
        custom: "gap-0 p-0",
        plain: "gap-s border-transparent bg-transparent p-0",
        stack: "gap-md p-md",
      },
      type: {
        default: "border-border/75 bg-card shadow-md",
        elevated: "border-border/75 bg-card shadow-lg",
        ghost: "border-transparent bg-transparent shadow-none",
        // Cards use the XL blur at rest. Explicit intensity scopes control the material.
        glass: "shadow-lg [&:not([data-effect-intensity]_*)]:[--effect-glass-blur:var(--blur-xl)]",
        gradient:
          "border-border/75 bg-gradient-to-br from-primary/35 via-card to-accent/40 shadow-md",
        outline: "border-border bg-transparent shadow-md",
        subtle: "border-border/50 bg-muted shadow-md",
      },
    },
  },
);

/** Actionable cards get a visible focus ring and optional elevation. */
export const cardInteractionVariants = cva("", {
  defaultVariants: { interaction: "static" },
  variants: {
    interaction: {
      lift: "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:shadow-lg [@media(hover:hover)_and_(pointer:fine)]:hover:border-primary/40 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[color-mix(in_srgb,var(--primary)_8%,var(--card))] [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-lg [@media(hover:none)]:[--effect-allow-motion:0]",
      static: "",
    },
  },
});

export type CardVariants = VariantProps<typeof cardVariants>;

/** Figma `appearance`. Overrides the surface colour and border that `type` sets. */
export const cardAppearanceVariants = cva("", {
  defaultVariants: { appearance: "default" },
  variants: {
    appearance: {
      default: "",
      header: "bg-gradient-to-b from-primary/40 to-card",
      muted: "bg-gradient-to-br from-foreground/15 to-muted",
      none: "border-dashed bg-transparent shadow-none",
      subtle: "bg-gradient-to-br from-accent/55 to-card",
    },
  },
});

/** Figma `Accent` (`position`). A gradient bar on one edge, painted above the surface. */
export const cardAccentVariants = cva("pointer-events-none absolute -z-10", {
  defaultVariants: { accent: "off" },
  variants: {
    accent: {
      bottom: "inset-x-0 bottom-0 h-1 bg-[linear-gradient(90deg,var(--primary),var(--accent))]",
      left: "inset-y-0 left-0 w-1 bg-[linear-gradient(180deg,var(--primary),var(--accent))]",
      off: "hidden",
      right: "inset-y-0 right-0 w-1 bg-[linear-gradient(180deg,var(--primary),var(--accent))]",
      top: "inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,var(--primary),var(--accent))]",
    },
  },
});

/** Figma `pattern`. A faint dot or grid texture behind the content. */
export const cardPatternVariants = cva(
  "pointer-events-none absolute inset-0 -z-10 bg-center bg-[length:20px_20px] opacity-35",
  {
    defaultVariants: { pattern: "off" },
    variants: {
      pattern: {
        dots: "bg-[radial-gradient(circle_at_1px_1px,var(--muted-foreground)_1px,transparent_0)]",
        grid: "bg-[linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)]",
        off: "hidden",
      },
    },
  },
);

/** Figma `backdrop`. A tinted wash behind the content. */
export const cardBackdropVariants = cva("pointer-events-none absolute inset-0 -z-10", {
  defaultVariants: { backdrop: "none" },
  variants: {
    backdrop: {
      accent:
        "bg-[radial-gradient(ellipse_at_top_right,color-mix(in_srgb,var(--primary)_16%,transparent),transparent_72%),linear-gradient(125deg,var(--card)_25%,color-mix(in_srgb,var(--card)_92%,var(--primary)))]",
      none: "hidden",
    },
  },
});

/** Figma `spotlight`. A tint layer clipped to the Card, visible on fine-pointer hover. */
export const cardSpotlightVariants = cva(
  "pointer-events-none absolute inset-0 -z-10 opacity-0 motion-safe:transition-opacity motion-safe:duration-[calc(var(--transition-fast)*var(--motion-scale,1))] motion-safe:[@media(hover:hover)_and_(pointer:fine)]:group-hover/card:opacity-(--motion-decor)",
  {
    defaultVariants: { spotlight: "none" },
    variants: {
      spotlight: {
        accent:
          "bg-[radial-gradient(circle_96px_at_var(--spot-x,50%)_var(--spot-y,50%),color-mix(in_srgb,var(--accent)_15%,transparent),transparent_75%)]",
        none: "hidden",
        primary:
          "bg-[radial-gradient(circle_220px_at_var(--spot-x,50%)_var(--spot-y,50%),color-mix(in_srgb,var(--primary)_15%,transparent),transparent_75%)]",
      },
    },
  },
);

// Figma 2662:2957 blurs a primary silhouette behind the surface. Filtering the
// alpha mask keeps the border and elevation intact, including on slotted cards.
const hoverGlow =
  "[--card-glow:drop-shadow(0_0_var(--blur-lg)_color-mix(in_srgb,var(--primary)_calc(20%*min(1,var(--shadow-level,1))*var(--motion-decor,1)),transparent))] ease-(--easing-standard) motion-safe:[@media(hover:hover)_and_(pointer:fine)]:hover:[filter:var(--card-glow)] motion-safe:focus-within:[filter:var(--card-glow)]";
const hoverTilt =
  "motion-safe:[@media(hover:hover)_and_(pointer:fine)]:hover:[transform:perspective(900px)_rotateX(calc(3deg*var(--motion-scale,1)))_rotateY(calc(-3deg*var(--motion-scale,1)))] motion-safe:focus-within:[transform:perspective(900px)_rotateX(calc(3deg*var(--motion-scale,1)))_rotateY(calc(-3deg*var(--motion-scale,1)))]";

/** Figma `Hover effect`. Pointer hover and keyboard focus share the treatment. */
export const cardHoverEffectVariants = cva("", {
  defaultVariants: { hoverEffect: "none" },
  variants: {
    hoverEffect: {
      glow: hoverGlow,
      "glow-and-tilt": `${hoverGlow} ${hoverTilt}`,
      none: "",
      tilt: hoverTilt,
    },
  },
});

/** Figma `Animation`. Uses the theme motion presets, which follow the motion preferences. */
export const cardMotionVariants = cva("", {
  defaultVariants: { motion: "none" },
  variants: {
    motion: {
      entrance: "motion-reveal [--motion-reveal-duration:var(--transition-medium)]",
      "fade-in": "motion-reveal [--motion-reveal-duration:var(--transition-smooth)]",
      float: "motion-card-float",
      none: "",
      pulse: "motion-card-pulse",
    },
  },
});
