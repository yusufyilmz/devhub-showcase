/**
 * Shared surface and item classes for menus built on Radix menu primitives.
 * They follow the Figma menu: a popover with a 6px radius, 32px rows and an accent highlight.
 * The shadow stays at `shadow-md`, the floating-menu value agreed with Figma.
 */

export const menuPanelClass =
  "z-[120] min-w-44 overflow-hidden rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-md outline-none motion-anchored";

export const menuItemClass =
  "relative flex min-h-8 cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none data-disabled:pointer-events-none data-disabled:opacity-50 data-highlighted:bg-accent data-highlighted:text-accent-foreground [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground data-highlighted:[&_svg]:text-accent-foreground";

/** Destructive items keep the red text and get a red tint when highlighted. */
export const menuDestructiveItemClass =
  "text-destructive-text data-highlighted:bg-destructive/10 data-highlighted:text-destructive-text [&_svg]:text-destructive-text data-highlighted:[&_svg]:text-destructive-text";

/** Checkbox and radio items leave room for their indicator. */
export const menuIndicatorItemClass = "pl-8";

export const menuLabelClass = "px-2 py-1.5 font-medium text-popover-foreground text-sm";

export const menuSeparatorClass = "m-1 h-px bg-border";
