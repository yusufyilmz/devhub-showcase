import type { ComponentProps } from "react";

import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@shared/theme/cn";

export const skeletonVariants = cva("block bg-muted motion-pulse [--motion-pulse-duration:1.5s]", {
  defaultVariants: { shape: "line" },
  variants: {
    shape: {
      block: "h-22 w-65 max-w-full rounded-md",
      circle: "size-10 rounded-full",
      line: "h-3 w-65 max-w-full rounded-md",
    },
  },
});

export type SkeletonVariants = VariantProps<typeof skeletonVariants>;

export type SkeletonProps = ComponentProps<"span"> & SkeletonVariants;

/**
 * A placeholder for content that is loading. It is decorative: pair it with a
 * visible or announced loading message so status does not rely on motion alone.
 */
export function Skeleton({ className, shape = "line", ...props }: SkeletonProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(skeletonVariants({ shape }), className)}
      data-shape={shape}
      data-slot="skeleton"
      {...props}
    />
  );
}
