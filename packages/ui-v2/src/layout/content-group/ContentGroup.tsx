import type { HTMLAttributes } from "react";

import { cn } from "cn";

export type ContentGroupLayout = "stack" | "row" | "grid" | "split";

export interface ContentGroupProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * `stack` places blocks in one column, `row` places them side by side from the tablet width,
   * `grid` makes two equal columns, and `split` gives the second block twice the first block's width.
   */
  layout?: ContentGroupLayout;
}

const layoutClasses = {
  grid: "grid grid-cols-1 md:grid-cols-2",
  row: "flex flex-col md:flex-row md:[&>*]:min-w-0 md:[&>*]:flex-1",
  split: "grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]",
  stack: "flex flex-col",
} satisfies Record<ContentGroupLayout, string>;

/** Arranges related blocks inside a Section. Each block keeps its own content and spacing. */
export function ContentGroup({ className, layout = "stack", ...props }: ContentGroupProps) {
  return (
    <div
      {...props}
      className={cn("min-w-0 gap-lg", layoutClasses[layout], className)}
      data-layout={layout}
    />
  );
}
