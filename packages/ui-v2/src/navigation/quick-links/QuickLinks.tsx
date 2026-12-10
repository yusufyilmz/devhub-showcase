import type { ComponentProps } from "react";

import { cn } from "cn";

export type QuickLinksProps = ComponentProps<"nav"> & {
  /** Required: the group needs a name, such as "Quick links". */
  "aria-label": string;
  /** `row` wraps across; `grid` makes equal columns; `column` stacks. */
  layout?: "row" | "grid" | "column";
};

/** Group several QuickLinkItem shortcuts in a row, a grid or a column. */
export function QuickLinks({ className, layout = "row", children, ...props }: QuickLinksProps) {
  return (
    <nav
      className={cn(
        layout === "row" && "flex flex-wrap gap-(--spacing-sm)",
        layout === "grid" && "grid grid-cols-1 gap-(--spacing-sm) sm:grid-cols-2 lg:grid-cols-3",
        layout === "column" && "flex flex-col gap-(--spacing-sm)",
        className,
      )}
      data-layout={layout}
      data-slot="quick-links"
      {...props}
    >
      {children}
    </nav>
  );
}
