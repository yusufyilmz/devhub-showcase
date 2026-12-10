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
