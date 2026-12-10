/** Shared surface and item classes for menus built on Radix menu primitives. */

export const menuPanelClass =
  "z-50 min-w-44 overflow-hidden rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-lg outline-none motion-fade";

export const menuItemClass =
  "relative flex h-8 cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none data-disabled:pointer-events-none data-disabled:text-muted-foreground data-highlighted:bg-accent data-highlighted:text-accent-foreground";

export const menuLabelClass = "px-2 py-1.5 font-medium text-sm text-foreground";

export const menuSeparatorClass = "-mx-1 my-1 h-px bg-border";
