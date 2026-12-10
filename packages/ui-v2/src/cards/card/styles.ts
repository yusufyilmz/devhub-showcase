import { cva, type VariantProps } from "class-variance-authority";

export const cardVariants = cva(
  "flex min-w-0 flex-col rounded-xl border text-card-foreground transition-[background-color,box-shadow,border-color] duration-200",
  {
    defaultVariants: { layout: "stack", type: "default" },
    variants: {
      layout: {
        plain: "gap-2 border-transparent bg-transparent p-0",
        stack: "gap-4 p-4",
      },
      type: {
        default: "border-border bg-card",
        elevated: "border-border bg-card shadow-sm",
        ghost: "border-transparent bg-transparent",
        glass: "border-border/60 bg-card/70 backdrop-blur-md",
        gradient: "border-border bg-gradient-to-br from-card to-muted",
        outline: "border-border bg-transparent",
        subtle: "border-transparent bg-muted",
      },
    },
  },
);

export type CardVariants = VariantProps<typeof cardVariants>;

/** Figma `appearance`. Overrides the surface colour and border that `type` sets. */
export const cardAppearanceVariants = cva("", {
  defaultVariants: { appearance: "default" },
  variants: {
    appearance: {
      default: "",
      header: "bg-gradient-to-b from-primary/15 to-card",
      muted: "bg-muted",
      none: "border-transparent bg-transparent shadow-none",
      subtle: "border-transparent bg-muted/40",
    },
  },
});

/** Figma `Accent` (`position`). A thin bar on one edge, painted above the surface. */
export const cardAccentVariants = cva("pointer-events-none absolute -z-10 bg-primary", {
  defaultVariants: { accent: "off" },
  variants: {
    accent: {
      bottom: "inset-x-0 bottom-0 h-1",
      left: "inset-y-0 left-0 w-1",
      off: "hidden",
      right: "inset-y-0 right-0 w-1",
      top: "inset-x-0 top-0 h-1",
    },
  },
});

/** Figma `pattern`. A faint dot or grid texture behind the content. */
export const cardPatternVariants = cva("pointer-events-none absolute inset-0 -z-10 opacity-60", {
  defaultVariants: { pattern: "off" },
  variants: {
    pattern: {
      dots: "bg-[radial-gradient(var(--color-border)_1px,transparent_1px)] bg-[length:16px_16px]",
      grid: "bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-[length:24px_24px]",
      off: "hidden",
    },
  },
});

/** Figma `backdrop`. A tinted wash behind the content. */
export const cardBackdropVariants = cva("pointer-events-none absolute inset-0 -z-10", {
  defaultVariants: { backdrop: "none" },
  variants: {
    backdrop: {
      accent: "bg-gradient-to-br from-primary/10 via-card to-accent/20",
      none: "hidden",
    },
  },
});

/** Figma `spotlight`. A radial glow from the top edge. */
export const cardSpotlightVariants = cva(
  "pointer-events-none absolute inset-0 -z-10 bg-radial-[at_50%_0%] to-transparent to-60%",
  {
    defaultVariants: { spotlight: "none" },
    variants: {
      spotlight: {
        accent: "from-accent/30",
        none: "hidden",
        primary: "from-primary/25",
      },
    },
  },
);

/** Figma `Hover effect`. Hover and keyboard focus both trigger it; reduced motion drops the tilt. */
export const cardHoverEffectVariants = cva(
  "transition-[border-color,box-shadow,transform] duration-200 motion-reduce:transform-none",
  {
    defaultVariants: { hoverEffect: "none" },
    variants: {
      hoverEffect: {
        glow: "hover:border-primary/40 hover:shadow-lg focus-within:border-primary/40 focus-within:shadow-lg",
        "glow-and-tilt":
          "hover:border-primary/40 hover:shadow-lg hover:[transform:perspective(800px)_rotateX(2deg)_rotateY(-2deg)] focus-within:border-primary/40 focus-within:shadow-lg focus-within:[transform:perspective(800px)_rotateX(2deg)_rotateY(-2deg)]",
        none: "",
        tilt: "hover:[transform:perspective(800px)_rotateX(2deg)_rotateY(-2deg)] focus-within:[transform:perspective(800px)_rotateX(2deg)_rotateY(-2deg)]",
      },
    },
  },
);

/** Figma `Animation`. Uses the src/motion presets, which follow the motion preferences. */
export const cardMotionVariants = cva("", {
  defaultVariants: { motion: "none" },
  variants: {
    motion: {
      entrance: "motion-reveal",
      "fade-in": "motion-fade",
      float: "motion-float",
      none: "",
      pulse: "motion-pulse",
    },
  },
});
