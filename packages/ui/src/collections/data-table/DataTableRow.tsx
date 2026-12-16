import type { ComponentProps } from "react";

import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@shared/theme/cn";

const dataTableRowVariants = cva(
  "h-11 border-b border-border text-sm transition-colors last:border-b-0",
  {
    defaultVariants: { state: "default" },
    variants: {
      state: {
        default: "bg-card text-foreground hover:bg-muted/50",
        dragging: "bg-card text-foreground motion-lift",
        header: "h-11 bg-muted text-muted-foreground",
        selected: "bg-muted text-foreground",
      },
    },
  },
);

export type DataTableRowState = NonNullable<VariantProps<typeof dataTableRowVariants>["state"]>;

export type DataTableRowProps = ComponentProps<"tr"> & {
  state?: DataTableRowState;
};

/** One table row. Cells are passed as children, so each row stays a plain `<tr>`. */
export function DataTableRow({ className, state = "default", ...props }: DataTableRowProps) {
  const selected = state === "selected";

  return (
    <tr
      aria-selected={selected || undefined}
      className={cn(dataTableRowVariants({ state }), className)}
      data-slot="data-table-row"
      data-state={state}
      {...props}
    />
  );
}
