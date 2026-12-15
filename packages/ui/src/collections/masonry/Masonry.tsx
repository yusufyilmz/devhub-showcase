import { Children, type ComponentProps } from "react";

import { cn } from "@shared/theme/cn";

export type MasonryProps = ComponentProps<"div"> & {
  /** Column count at large widths. Narrow screens stack into one column. */
  columns?: 1 | 2 | 3;
};

const columnClasses = {
  1: "columns-1",
  2: "columns-1 md:columns-2",
  3: "columns-1 md:columns-2 lg:columns-3",
} as const;

/**
 * Stacks cards into balanced columns while keeping reading order top to bottom.
 * Each child keeps its own height and never splits across a column break.
 */
export function Masonry({ children, className, columns = 3, ...props }: MasonryProps) {
  return (
    <div
      className={cn("gap-sm", columnClasses[columns], className)}
      data-columns={columns}
      data-slot="masonry"
      {...props}
    >
      {Children.map(children, (child) =>
        child == null || typeof child === "boolean" ? null : (
          <div
            className="mb-sm break-inside-avoid [&>[data-slot=card].shadow-md]:shadow-lg"
            data-slot="masonry-item"
          >
            {child}
          </div>
        ),
      )}
    </div>
  );
}
