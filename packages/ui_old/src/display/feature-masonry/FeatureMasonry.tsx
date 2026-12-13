import type { ComponentProps } from "react";

import { cn } from "cn";

import { MasonryGrid } from "../../layout/masonry-grid/MasonryGrid";

export type FeatureMasonryProps = ComponentProps<typeof MasonryGrid>;

export function FeatureMasonry({ className, ...props }: FeatureMasonryProps) {
  return (
    <MasonryGrid
      className={cn(
        "[&_[data-slot=masonry-item]>[data-slot=card]]:border-transparent [&_[data-slot=masonry-item]>[data-slot=card]]:[background:linear-gradient(var(--card),var(--card))_padding-box,linear-gradient(225deg,var(--primary),var(--border)_65%)_border-box]",
        className,
      )}
      {...props}
    />
  );
}
