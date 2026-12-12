"use client";

import type { ReactNode } from "react";

import { cn } from "cn";
import { ChevronDown } from "lucide-react";
import { NavigationMenu as NavigationMenuPrimitive } from "radix-ui";

export type NavigationMenuNavbarItemProps = {
  /** Text of the top-level item, such as "Explore". */
  label: ReactNode;
  /** Unique name for the item inside its menu. Radix uses it to track the open panel. */
  value: string;
  /** Marks the item as the section the reader is in. */
  active?: boolean;
  /** Shows a chevron that turns when the panel opens. */
  showChevron?: boolean;
  /** Panel content, usually a NavigationMenuPanel. Omit it for an item without a panel. */
  children?: ReactNode;
  className?: string;
};

/** One top-level item in a NavigationMenu. Its trigger opens the panel passed as children. */
export function NavigationMenuNavbarItem({
  label,
  value,
  active = false,
  showChevron = false,
  children,
  className,
}: NavigationMenuNavbarItemProps) {
  return (
    <NavigationMenuPrimitive.Item value={value}>
      <NavigationMenuPrimitive.Trigger
        className={cn(
          "group flex h-8 cursor-pointer items-center justify-center gap-1 rounded-lg px-3 text-[13px] leading-5 text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-[state=open]:text-foreground data-active:bg-primary/12 data-active:font-medium data-active:text-primary",
          className,
        )}
        data-active={active || undefined}
        data-slot="navigation-menu-navbar-item"
      >
        {label}
        {showChevron ? (
          <ChevronDown
            aria-hidden="true"
            className="size-3 transition-transform group-data-[state=open]:rotate-180"
            strokeWidth={2}
          />
        ) : null}
      </NavigationMenuPrimitive.Trigger>
      {/* Inline panels sit under the bar; without this they take space inside the row. `w-max` lets
          Radix measure the panel's own width for the shared viewport. */}
      {children ? (
        <NavigationMenuPrimitive.Content className="w-max in-data-[viewport=false]:absolute in-data-[viewport=false]:top-full in-data-[viewport=false]:left-0 in-data-[viewport=false]:z-50 in-data-[viewport=false]:mt-2">
          {children}
        </NavigationMenuPrimitive.Content>
      ) : null}
    </NavigationMenuPrimitive.Item>
  );
}
