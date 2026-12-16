import type { ComponentProps } from "react";

import { cn } from "@shared/theme/cn";

import { navigationMenuShadow } from "../menu-styles";

/**
 * The surface that holds destinations in columns, separated by dividers. Use it as the children of
 * a NavigationMenuNavbarItem. Each direct child becomes one column.
 */
export function NavigationMenuPanel({ className, children, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "grid w-max max-w-full lg:max-w-[calc(100vw-2rem)] grid-cols-1 gap-y-(--spacing-lg) divide-y divide-border lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none lg:divide-x lg:divide-y-0 rounded-2xl border border-border bg-popover p-sm sm:p-lg text-popover-foreground [&>*]:min-w-0 [&>*]:rounded-none lg:[&>*]:px-lg lg:[&>*:first-child]:pl-0 lg:[&>*:last-child]:pr-0 max-lg:[&>*:not(:last-child)]:pb-lg",
        navigationMenuShadow,
        // The shared viewport already draws the surface, so the panel drops its own.
        "in-data-[slot=navigation-menu]:max-h-[calc(100dvh-6rem)] in-data-[slot=navigation-menu]:overflow-y-auto in-data-[slot=navigation-menu]:overscroll-contain",
        "in-data-[viewport=true]:rounded-none in-data-[viewport=true]:border-0 in-data-[viewport=true]:bg-transparent in-data-[viewport=true]:shadow-none",
        className,
      )}
      data-slot="navigation-menu-panel"
      {...props}
    >
      {children}
    </div>
  );
}
