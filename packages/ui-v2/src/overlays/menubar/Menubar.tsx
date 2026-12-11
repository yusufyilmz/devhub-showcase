"use client";

import type { ComponentProps, ReactNode } from "react";

import { cn } from "cn";
import { Check, ChevronRight } from "lucide-react";
import { Menubar as MenubarPrimitive } from "radix-ui";

import { useThemeScope } from "../../theme/theme-scope/context";
import {
  menuItemClass as itemClass,
  menuDestructiveItemClass,
  menuIndicatorItemClass,
  menuLabelClass,
  menuSeparatorClass,
  menuPanelClass as panelClass,
} from "../menu-styles";

/** The horizontal bar that holds the top-level menu triggers. */
export function Menubar({ className, ...props }: ComponentProps<typeof MenubarPrimitive.Root>) {
  return (
    <MenubarPrimitive.Root
      className={cn(
        "flex h-9 items-center gap-1 rounded-md border border-border bg-background p-1",
        className,
      )}
      data-slot="menubar"
      {...props}
    />
  );
}

export const MenubarMenu = MenubarPrimitive.Menu;
export const MenubarGroup = MenubarPrimitive.Group;
export const MenubarRadioGroup = MenubarPrimitive.RadioGroup;
export const MenubarSub = MenubarPrimitive.Sub;

/**
 * A top-level menu label, such as File or Edit. Pressing it or moving onto it with the arrow keys
 * opens its menu; Radix moves focus between the triggers of one bar.
 */
export function MenubarTrigger({
  className,
  ...props
}: ComponentProps<typeof MenubarPrimitive.Trigger>) {
  return (
    <MenubarPrimitive.Trigger
      className={cn(
        "flex cursor-default select-none items-center rounded-sm px-2 py-1 font-medium text-sm text-foreground outline-none data-[state=open]:bg-accent data-[state=open]:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
        className,
      )}
      data-slot="menubar-trigger"
      {...props}
    />
  );
}

/** The menu panel for one top-level trigger. Portal content spreads the theme scope of the bar. */
export function MenubarContent({
  className,
  align = "start",
  sideOffset = 8,
  ...props
}: ComponentProps<typeof MenubarPrimitive.Content>) {
  const scope = useThemeScope();
  return (
    <MenubarPrimitive.Portal>
      <MenubarPrimitive.Content
        {...scope}
        align={align}
        className={cn(panelClass, "min-w-48", className)}
        data-slot="menubar-content"
        sideOffset={sideOffset}
        {...props}
      />
    </MenubarPrimitive.Portal>
  );
}

export function MenubarSubContent({
  className,
  ...props
}: ComponentProps<typeof MenubarPrimitive.SubContent>) {
  const scope = useThemeScope();
  return (
    <MenubarPrimitive.Portal>
      <MenubarPrimitive.SubContent
        {...scope}
        className={cn(panelClass, className)}
        data-slot="menubar-sub-content"
        {...props}
      />
    </MenubarPrimitive.Portal>
  );
}

export function MenubarItem({
  className,
  inset,
  variant = "default",
  ...props
}: ComponentProps<typeof MenubarPrimitive.Item> & {
  inset?: boolean;
  variant?: "default" | "destructive";
}) {
  return (
    <MenubarPrimitive.Item
      className={cn(
        itemClass,
        inset && "pl-8",
        variant === "destructive" && menuDestructiveItemClass,
        className,
      )}
      data-slot="menubar-item"
      data-variant={variant}
      {...props}
    />
  );
}

export function MenubarCheckboxItem({
  className,
  children,
  ...props
}: ComponentProps<typeof MenubarPrimitive.CheckboxItem>) {
  return (
    <MenubarPrimitive.CheckboxItem
      className={cn(itemClass, menuIndicatorItemClass, className)}
      data-slot="menubar-checkbox-item"
      {...props}
    >
      <span className="absolute left-2 flex size-4 items-center justify-center">
        <MenubarPrimitive.ItemIndicator>
          <Check aria-hidden className="size-4" />
        </MenubarPrimitive.ItemIndicator>
      </span>
      {children}
    </MenubarPrimitive.CheckboxItem>
  );
}

export function MenubarRadioItem({
  className,
  children,
  ...props
}: ComponentProps<typeof MenubarPrimitive.RadioItem>) {
  return (
    <MenubarPrimitive.RadioItem
      className={cn(itemClass, menuIndicatorItemClass, className)}
      data-slot="menubar-radio-item"
      {...props}
    >
      <span className="absolute left-2 flex size-4 items-center justify-center">
        <MenubarPrimitive.ItemIndicator>
          <span aria-hidden className="size-2 rounded-full bg-current" />
        </MenubarPrimitive.ItemIndicator>
      </span>
      {children}
    </MenubarPrimitive.RadioItem>
  );
}

export function MenubarSubTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof MenubarPrimitive.SubTrigger>) {
  return (
    <MenubarPrimitive.SubTrigger
      className={cn(itemClass, "data-[state=open]:bg-accent", className)}
      data-slot="menubar-sub-trigger"
      {...props}
    >
      {children}
      <ChevronRight aria-hidden className="ml-auto size-4 text-muted-foreground" />
    </MenubarPrimitive.SubTrigger>
  );
}

export function MenubarLabel({
  className,
  ...props
}: ComponentProps<typeof MenubarPrimitive.Label>) {
  return (
    <MenubarPrimitive.Label
      className={cn(menuLabelClass, className)}
      data-slot="menubar-label"
      {...props}
    />
  );
}

export function MenubarSeparator({
  className,
  ...props
}: ComponentProps<typeof MenubarPrimitive.Separator>) {
  return (
    <MenubarPrimitive.Separator
      className={cn(menuSeparatorClass, className)}
      data-slot="menubar-separator"
      {...props}
    />
  );
}

/** Keyboard shortcut hint aligned to the end of a menu item. */
export function MenubarShortcut({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <span className={cn("ml-auto text-muted-foreground text-xs tracking-widest", className)}>
      {children}
    </span>
  );
}
