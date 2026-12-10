import type { ComponentProps } from "react";

import { cn } from "cn";

/**
 * The surface that holds destinations in columns, separated by dividers. Use it as the children of
 * a NavigationMenuNavbarItem. Each direct child becomes one column.
 */
export function NavigationMenuPanel({ className, children, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "grid w-max max-w-[calc(100vw-2rem)] auto-cols-fr grid-flow-col divide-x divide-border rounded-2xl border border-border bg-popover p-6 text-popover-foreground shadow-lg [&>*]:min-w-0 [&>*]:rounded-none [&>*]:px-6 [&>*:first-child]:pl-0 [&>*:last-child]:pr-0",
        className,
      )}
      data-slot="navigation-menu-panel"
      {...props}
    >
      {children}
    </div>
  );
}
