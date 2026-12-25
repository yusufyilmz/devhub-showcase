"use client";

import { type ComponentProps, createContext, type ReactNode, useContext } from "react";

import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui";

import { cn } from "../../styles/cn";
import {
  type MenuItemDensity,
  type MenuItemPresentation,
  menuDestructiveItemClass,
  menuLabelClass,
  menuPanelClass,
  menuSeparatorClass,
  menuShortcutClass,
  radixMenuItemClass,
} from "../menu-styles";
import { usePortalScope } from "../usePortalScope";

/** Offer a list of actions for one item behind a trigger button. */
export const DropdownMenu = DropdownMenuPrimitive.Root;
export const DropdownMenuGroup = DropdownMenuPrimitive.Group;
export const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;

const DropdownMenuItemPresentation = createContext<MenuItemPresentation>("standard");

export type DropdownMenuContentProps = ComponentProps<typeof DropdownMenuPrimitive.Content> & {
  /** Heading shown above the items. */
  label?: string;
  /** Sets the row appearance for items in this panel. */
  itemPresentation?: MenuItemPresentation;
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
  itemPresentation = "standard",
  ...props
}: DropdownMenuContentProps) {
  const portal = usePortalScope();
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        {...props}
        {...portal.attributes}
        align={align}
        className={cn(menuPanelClass, "min-w-48", className, portal.className)}
        data-slot="dropdown-menu-content"
        sideOffset={sideOffset}
      >
        {label ? <DropdownMenuLabel>{label}</DropdownMenuLabel> : null}
        <DropdownMenuItemPresentation.Provider value={itemPresentation}>
          {children}
        </DropdownMenuItemPresentation.Provider>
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
      className={cn(menuLabelClass, className)}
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
  density?: MenuItemDensity;
  presentation?: MenuItemPresentation;
};

/** One action in the menu. Disabled items stay visible but cannot be focused or chosen. */
export function DropdownMenuItem({
  icon,
  shortcut,
  destructive = false,
  density,
  presentation,
  className,
  children,
  ...props
}: DropdownMenuItemProps) {
  const panelPresentation = useContext(DropdownMenuItemPresentation);
  return (
    <DropdownMenuPrimitive.Item
      className={cn(
        radixMenuItemClass(presentation ?? panelPresentation, density),
        destructive && menuDestructiveItemClass,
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
          {shortcut ? <span className={menuShortcutClass}>{shortcut}</span> : null}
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
      className={cn(menuSeparatorClass, className)}
      data-slot="dropdown-menu-separator"
      {...props}
    />
  );
}
