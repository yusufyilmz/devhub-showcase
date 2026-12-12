"use client";

import type { ComponentProps } from "react";

import { cn } from "cn";
import { NavigationMenu as NavigationMenuPrimitive } from "radix-ui";

export type NavigationMenuProps = ComponentProps<typeof NavigationMenuPrimitive.Root> & {
  /** Names the menu for assistive technology, such as "Main". */
  "aria-label": string;
  /** Shows open panels in one shared viewport under the bar. Turn it off to open panels inline. */
  viewport?: boolean;
};

/**
 * The top-level menu bar. Items open their panels with the pointer, Enter or Space, and Radix
 * keeps arrow-key movement and Escape handling.
 */
export function NavigationMenu({
  children,
  className,
  viewport = true,
  ...props
}: NavigationMenuProps) {
  return (
    <NavigationMenuPrimitive.Root
      className={cn("relative flex max-w-max items-center justify-center", className)}
      data-slot="navigation-menu"
      data-viewport={viewport}
      {...props}
    >
      <NavigationMenuPrimitive.List className="flex list-none items-center gap-0.5">
        {children}
      </NavigationMenuPrimitive.List>
      {viewport ? (
        <div className="absolute top-full left-0 isolate z-50 flex w-full justify-start">
          <NavigationMenuPrimitive.Viewport className="relative mt-2 h-(--radix-navigation-menu-viewport-height) w-(--radix-navigation-menu-viewport-width) max-w-[calc(100vw-2rem)] shrink-0 origin-top overflow-hidden rounded-2xl border border-border bg-popover text-popover-foreground shadow-lg motion-fade" />
        </div>
      ) : null}
    </NavigationMenuPrimitive.Root>
  );
}
