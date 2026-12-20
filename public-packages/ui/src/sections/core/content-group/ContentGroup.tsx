import type { HTMLAttributes } from "react";

import { Masonry } from "../../../collections/masonry";
import { cn } from "../../../styles/cn";

export type ContentGroupLayout = "stack" | "row" | "grid" | "split" | "masonry";

export interface ContentGroupProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * `stack` places blocks in one column, `row` places them side by side from the tablet width,
   * `grid` makes two equal columns, `split` gives the second block twice the first block's width,
   * and `masonry` balances direct children across columns in source order.
   */
  layout?: ContentGroupLayout;
}

const layoutClasses = {
  grid: "grid grid-cols-1 md:grid-cols-2",
  row: "flex flex-col md:flex-row md:[&>*]:min-w-0 md:[&>*]:flex-1",
  split: "grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]",
  stack: "flex flex-col",
} satisfies Record<Exclude<ContentGroupLayout, "masonry">, string>;

/** Arranges related blocks inside a Section. Each block keeps its own content and spacing. */
export function ContentGroup({ className, layout = "stack", ...props }: ContentGroupProps) {
  if (layout === "masonry") {
    return <Masonry {...props} className={cn("min-w-0", className)} data-layout={layout} />;
  }

  return (
    <div
      {...props}
      className={cn("min-w-0 gap-lg", layoutClasses[layout], className)}
      data-layout={layout}
    />
  );
}
