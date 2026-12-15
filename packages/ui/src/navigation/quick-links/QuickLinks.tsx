import type { ComponentProps } from "react";

import { cn } from "@shared/theme/cn";

const layouts = {
  column: "grid-cols-1",
  grid: "grid-cols-1 @min-[580px]:grid-cols-2",
  row: "grid-cols-1 @min-[580px]:grid-cols-2 @min-[1050px]:grid-cols-4",
} as const;

export type QuickLinksProps = ComponentProps<"nav"> & {
  /** Required: the group needs a name, such as "Quick links". */
  "aria-label": string;
  /** `row` runs up to four across, `grid` two across, `column` stacks. Widths follow the container. */
  layout?: keyof typeof layouts;
};

/** A card that groups QuickLinkItem shortcuts in a row, a grid or a column. */
export function QuickLinks({ children, className, layout = "row", ...props }: QuickLinksProps) {
  return (
    <nav
      className={cn("@container min-w-0 rounded-lg border border-border bg-card p-md", className)}
      data-layout={layout}
      data-slot="quick-links"
      {...props}
    >
      <div className={cn("grid min-w-0 gap-sm", layouts[layout])}>{children}</div>
    </nav>
  );
}
