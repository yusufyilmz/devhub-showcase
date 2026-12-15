import type { ComponentProps } from "react";

import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@shared/theme/cn";

export const badgeVariants = cva(
  "inline-flex h-5.5 w-fit shrink-0 items-center justify-center gap-xs overflow-hidden whitespace-nowrap rounded-full border border-transparent px-s text-xs leading-4 font-medium [&_svg]:pointer-events-none [&_svg]:size-3",
  {
    defaultVariants: { variant: "default" },
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        destructive: "bg-destructive text-destructive-foreground",
        ghost: "text-foreground",
        link: "text-primary",
        outline: "border-border text-foreground",
        secondary: "bg-muted text-foreground",
      },
    },
  },
);

export type BadgeVariants = VariantProps<typeof badgeVariants>;

export type BadgeProps = ComponentProps<"span"> & BadgeVariants;

/** A short, non-interactive label for status, count or category. Pair colour with its text. */
export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(badgeVariants({ variant }), className)}
      data-slot="badge"
      data-variant={variant}
      {...props}
    />
  );
}
