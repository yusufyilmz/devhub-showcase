import type { ComponentProps } from "react";

import { cn } from "../../styles/cn";

export type ActionGroupProps = ComponentProps<"div"> & {
  layout?: "inline" | "stacked";
};

/** Group related actions inline or stacked, with an accessible name. */
export function ActionGroup({
  layout = "inline",
  className,
  role = "group",
  ...props
}: ActionGroupProps) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-wrap gap-3",
        layout === "stacked" && "flex-col items-stretch",
        className,
      )}
      data-layout={layout}
      data-slot="action-group"
      role={role}
      {...props}
    />
  );
}
