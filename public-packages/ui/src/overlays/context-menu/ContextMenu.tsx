"use client";

import type { ComponentProps, ReactNode } from "react";

import { Check, ChevronRight } from "lucide-react";
import { ContextMenu as ContextMenuPrimitive } from "radix-ui";

import { cn } from "../../styles/cn";
import { useThemeScope } from "../../theme/providers/theme-scope/theme-scope-context";
import {
  menuItemClass as itemClass,
  menuDestructiveItemClass,
  menuIndicatorItemClass,
  menuLabelClass,
  menuSeparatorClass,
  menuShortcutClass,
  menuPanelClass as panelClass,
} from "../menu-styles";

/** Offer actions for an item at the pointer on right-click or the context-menu key. */
export const ContextMenu = ContextMenuPrimitive.Root;
export const ContextMenuTrigger = ContextMenuPrimitive.Trigger;
export const ContextMenuGroup = ContextMenuPrimitive.Group;
export const ContextMenuRadioGroup = ContextMenuPrimitive.RadioGroup;
export const ContextMenuSub = ContextMenuPrimitive.Sub;

/**
 * The menu panel that opens at the pointer on right-click or the context-menu key.
 * Portal content spreads the theme scope so it keeps the scope of the page that opened it.
 */
export function ContextMenuContent({
  className,
  ...props
}: ComponentProps<typeof ContextMenuPrimitive.Content>) {
  const scope = useThemeScope();
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.Content
        {...scope}
        className={cn(panelClass, className)}
        data-slot="context-menu-content"
        {...props}
      />
    </ContextMenuPrimitive.Portal>
  );
}

export function ContextMenuSubContent({
  className,
  ...props
}: ComponentProps<typeof ContextMenuPrimitive.SubContent>) {
  const scope = useThemeScope();
  return (
    <ContextMenuPrimitive.Portal>
      <ContextMenuPrimitive.SubContent
        {...scope}
        className={cn(panelClass, className)}
        data-slot="context-menu-sub-content"
        {...props}
      />
    </ContextMenuPrimitive.Portal>
  );
}

export function ContextMenuItem({
  className,
  inset,
  variant = "default",
  ...props
}: ComponentProps<typeof ContextMenuPrimitive.Item> & {
  inset?: boolean;
  variant?: "default" | "destructive";
}) {
  return (
    <ContextMenuPrimitive.Item
      className={cn(
        itemClass,
        inset && "pl-8",
        variant === "destructive" && menuDestructiveItemClass,
        className,
      )}
      data-slot="context-menu-item"
      data-variant={variant}
      {...props}
    />
  );
}

export function ContextMenuCheckboxItem({
  className,
  children,
  ...props
}: ComponentProps<typeof ContextMenuPrimitive.CheckboxItem>) {
  return (
    <ContextMenuPrimitive.CheckboxItem
      className={cn(itemClass, menuIndicatorItemClass, className)}
      data-slot="context-menu-checkbox-item"
      {...props}
    >
      <span className="absolute left-2 flex size-4 items-center justify-center">
        <ContextMenuPrimitive.ItemIndicator>
          <Check aria-hidden className="size-4" />
        </ContextMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.CheckboxItem>
  );
}

export function ContextMenuRadioItem({
  className,
  children,
  ...props
}: ComponentProps<typeof ContextMenuPrimitive.RadioItem>) {
  return (
    <ContextMenuPrimitive.RadioItem
      className={cn(itemClass, menuIndicatorItemClass, className)}
      data-slot="context-menu-radio-item"
      {...props}
    >
      <span className="absolute left-2 flex size-4 items-center justify-center">
        <ContextMenuPrimitive.ItemIndicator>
          <span aria-hidden className="size-2 rounded-full bg-current" />
        </ContextMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </ContextMenuPrimitive.RadioItem>
  );
}

export function ContextMenuSubTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof ContextMenuPrimitive.SubTrigger>) {
  return (
    <ContextMenuPrimitive.SubTrigger
      className={cn(itemClass, "data-[state=open]:bg-muted", className)}
      data-slot="context-menu-sub-trigger"
      {...props}
    >
      {children}
      <ChevronRight aria-hidden className="ml-auto size-4 text-muted-foreground" />
    </ContextMenuPrimitive.SubTrigger>
  );
}

export function ContextMenuLabel({
  className,
  ...props
}: ComponentProps<typeof ContextMenuPrimitive.Label>) {
  return (
    <ContextMenuPrimitive.Label
      className={cn(menuLabelClass, className)}
      data-slot="context-menu-label"
      {...props}
    />
  );
}

export function ContextMenuSeparator({
  className,
  ...props
}: ComponentProps<typeof ContextMenuPrimitive.Separator>) {
  return (
    <ContextMenuPrimitive.Separator
      className={cn(menuSeparatorClass, className)}
      data-slot="context-menu-separator"
      {...props}
    />
  );
}

/** Keyboard shortcut hint aligned to the end of a menu item. */
export function ContextMenuShortcut({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <span className={cn(menuShortcutClass, className)}>{children}</span>;
}
