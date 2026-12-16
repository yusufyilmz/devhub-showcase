import type { ComponentProps } from "react";

import { cn } from "@shared/theme/cn";

export type ToolbarLayout = "wrap" | "stacked";

export type ToolbarProps = ComponentProps<"div"> & {
  /** Wrap related controls onto another row, or stack them in a column. */
  layout?: ToolbarLayout;
};

/** A surface for related controls in their ordinary tab order. */
export function Toolbar({ className, layout = "wrap", ...props }: ToolbarProps) {
  return (
    // biome-ignore lint/a11y/useSemanticElements: Toolbar groups navigation, controls and nested form groups.
    <div
      className={cn(
        "flex min-w-0 gap-sm rounded-lg border border-border bg-card bg-linear-to-b from-primary/[3.5%] to-transparent p-sm text-card-foreground shadow-sm",
        layout === "stacked" ? "flex-col items-stretch" : "flex-wrap items-center",
        className,
      )}
      data-slot="toolbar"
      role="group"
      {...props}
    />
  );
}
