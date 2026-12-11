import { cva, type VariantProps } from "class-variance-authority";

export const cardVariants = cva(
  "relative flex min-w-0 flex-col rounded-xl border text-card-foreground inset-shadow-[0_1px_0_color-mix(in_srgb,var(--card-foreground)_5%,transparent)] motion-safe:transition-[background-color,box-shadow,border-color,translate,scale,transform] motion-safe:duration-[calc(var(--transition-fast)*var(--motion-scale,1))]",
  {
    defaultVariants: { layout: "stack", type: "default" },
    variants: {
      layout: {
        plain: "gap-2 border-transparent bg-transparent p-0",
        stack: "gap-4 p-4",
      },
      type: {
        default: "border-border/75 bg-card",
        elevated: "border-border/75 bg-card shadow-lg",
        ghost: "border-transparent bg-transparent inset-shadow-none",
        glass: "border-border/40 bg-card/30 shadow-lg backdrop-blur-xl",
        gradient: "border-border/75 bg-gradient-to-br from-primary/35 via-card to-accent/40",
        outline: "border-border bg-transparent inset-shadow-none",
        subtle: "border-border/50 bg-muted",
      },
    },
  },
);

/** Actionable cards get a visible focus ring and optional elevation. */
export const cardInteractionVariants = cva("", {
  compoundVariants: [
    {
      className: "motion-safe:active:[scale:calc(1_-_0.03*var(--motion-scale,1))]",
      interaction: "lift",
      slotted: true,
    },
  ],
  defaultVariants: { interaction: "static" },
  variants: {
    interaction: {
      lift: "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [@media(hover:hover)_and_(pointer:fine)]:hover:border-primary/40 [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-md motion-safe:[@media(hover:hover)_and_(pointer:fine)]:hover:[translate:0_calc(-2px*var(--motion-scale,1))]",
      static: "",
    },
    slotted: { false: "", true: "" },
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
      bottom:
        "inset-x-0 bottom-0 h-1 bg-[linear-gradient(90deg,var(--primary),var(--secondary),var(--accent))]",
      left: "inset-y-0 left-0 w-1 bg-[linear-gradient(180deg,var(--primary),var(--secondary),var(--accent))]",
      off: "hidden",
      right:
        "inset-y-0 right-0 w-1 bg-[linear-gradient(180deg,var(--primary),var(--secondary),var(--accent))]",
      top: "inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,var(--primary),var(--secondary),var(--accent))]",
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
        grid: "bg-[linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] opacity-100",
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
          "bg-[radial-gradient(circle_96px_at_var(--spot-x,50%)_var(--spot-y,50%),color-mix(in_srgb,var(--accent)_45%,transparent),transparent_75%)]",
        none: "hidden",
        primary:
          "bg-[radial-gradient(circle_220px_at_var(--spot-x,50%)_var(--spot-y,50%),color-mix(in_srgb,var(--primary)_15%,transparent),transparent_75%)]",
      },
    },
  },
);

const hoverGlow =
  "[@media(hover:hover)_and_(pointer:fine)]:hover:border-primary/40 motion-safe:[@media(hover:hover)_and_(pointer:fine)]:hover:shadow-[0_0_16px_--alpha(var(--primary)/18%)] focus-within:border-primary/40 motion-safe:focus-within:shadow-[0_0_16px_--alpha(var(--primary)/18%)]";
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

/** Figma `Animation`. Uses the src/motion presets, which follow the motion preferences. */
export const cardMotionVariants = cva("", {
  defaultVariants: { motion: "none" },
  variants: {
    motion: {
      entrance: "motion-reveal [--motion-reveal-duration:var(--transition-medium)]",
      "fade-in": "motion-fade [--motion-fade-duration:var(--transition-smooth)]",
      float: "motion-float",
      none: "",
      pulse: "motion-pulse",
    },
  },
});
