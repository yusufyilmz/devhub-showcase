import type { HTMLAttributes } from "react";

import { cn } from "../../../styles/cn";

export type CollectionGridColumns = 1 | 2 | 3 | 4;

export interface CollectionGridProps extends HTMLAttributes<HTMLDivElement> {
  /** Column count on wide screens. Narrow screens always use one column. */
  columns?: CollectionGridColumns;
}

const columnClasses = {
  1: "grid-cols-1",
  2: "grid-cols-1 md:grid-cols-2",
  3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
} satisfies Record<CollectionGridColumns, string>;

/** Lays out equal-width items such as cards or previews. Each item keeps its own content. */
export function CollectionGrid({ className, columns = 3, ...props }: CollectionGridProps) {
  return (
    <div
      {...props}
      className={cn("grid min-w-0 gap-lg", columnClasses[columns], className)}
      data-columns={columns}
    />
  );
}
