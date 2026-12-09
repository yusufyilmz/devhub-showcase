import { Children, type CSSProperties, type ReactNode } from "react";

import { cn } from "cn";

export function MasonryGrid({
  children,
  className,
  columns = 3,
  gap = "1.25rem",
}: {
  children: ReactNode;
  className?: string;
  columns?: number;
  gap?: string;
}) {
  const style = {
    "--masonry-columns": columns,
    "--masonry-gap": gap,
  } as CSSProperties;

  return (
    <div
      className={cn(
        "w-full min-w-0 columns-1 [column-gap:var(--masonry-gap)] md:columns-2 lg:[column-count:var(--masonry-columns)]",
        className,
      )}
      data-slot="masonry-grid"
      style={style}
    >
      {Children.map(children, (child) =>
        child == null ? null : (
          <div
            className="mb-[var(--masonry-gap)] flow-root min-w-0 break-inside-avoid wrap-anywhere"
            data-slot="masonry-item"
          >
            {child}
          </div>
        ),
      )}
    </div>
  );
}
