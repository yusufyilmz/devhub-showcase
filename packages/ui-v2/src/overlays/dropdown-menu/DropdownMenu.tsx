"use client";

import type { ComponentProps, ReactNode } from "react";

import { cn } from "cn";
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui";

import { usePortalScope } from "../portal-scope";

export const DropdownMenu = DropdownMenuPrimitive.Root;
export const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;

export type DropdownMenuContentProps = ComponentProps<typeof DropdownMenuPrimitive.Content> & {
  /** Heading shown above the items. */
  label?: string;
};

/**
 * A menu of actions opened by a trigger. Arrow keys move between items, Home and End jump to the
 * ends, typing a letter jumps to a matching item, and Escape closes the menu and returns focus.
 */
export function DropdownMenuContent({
  label,
  align = "start",
  sideOffset = 6,
  className,
  children,
  ...props
}: DropdownMenuContentProps) {
  const portal = usePortalScope();
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        {...props}
        {...portal.attributes}
        align={align}
        className={cn(
          "z-50 min-w-48 overflow-hidden rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-lg motion-fade",
          className,
          portal.className,
        )}
        data-slot="dropdown-menu-content"
        sideOffset={sideOffset}
      >
        {label ? <DropdownMenuLabel>{label}</DropdownMenuLabel> : null}
        {children}
      </DropdownMenuPrimitive.Content>
    </DropdownMenuPrimitive.Portal>
  );
}

export function DropdownMenuLabel({
  className,
  ...props
}: ComponentProps<typeof DropdownMenuPrimitive.Label>) {
  return (
    <DropdownMenuPrimitive.Label
      className={cn("px-2 py-1.5 font-medium text-muted-foreground text-xs", className)}
      data-slot="dropdown-menu-label"
      {...props}
    />
  );
}

export type DropdownMenuItemProps = ComponentProps<typeof DropdownMenuPrimitive.Item> & {
  /** Icon shown before the text. */
  icon?: ReactNode;
  /** Keyboard shortcut shown at the end, for display only. */
  shortcut?: string;
  /** Marks the item as a destructive action. */
  destructive?: boolean;
};

/** One action in the menu. Disabled items stay visible but cannot be focused or chosen. */
export function DropdownMenuItem({
  icon,
  shortcut,
  destructive = false,
  className,
  children,
  ...props
}: DropdownMenuItemProps) {
  return (
    <DropdownMenuPrimitive.Item
      className={cn(
        "relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground [&_svg]:size-4 [&_svg]:shrink-0",
        destructive && "text-destructive-text data-[highlighted]:text-destructive-text",
        className,
      )}
      data-slot="dropdown-menu-item"
      {...props}
    >
      {/* With asChild the child is the item itself, such as a link, so nothing wraps it. */}
      {props.asChild ? (
        children
      ) : (
        <>
          {icon}
          <span className="min-w-0 flex-1 truncate">{children}</span>
          {shortcut ? (
            <span className="ml-auto text-muted-foreground text-xs tracking-widest">
              {shortcut}
            </span>
          ) : null}
        </>
      )}
    </DropdownMenuPrimitive.Item>
  );
}

export function DropdownMenuSeparator({
  className,
  ...props
}: ComponentProps<typeof DropdownMenuPrimitive.Separator>) {
  return (
    <DropdownMenuPrimitive.Separator
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      data-slot="dropdown-menu-separator"
      {...props}
    />
  );
}
