/**
 * Shared surface and item classes for menus built on Radix menu primitives.
 * They follow the live menu surface: a rounded popover with a soft primary glow at the top,
 * roomy rows and a primary-tinted highlight. The shadow stays at `shadow-md`, the floating-menu
 * value agreed with Figma.
 */

export const menuPanelClass =
  "z-[120] min-w-44 overflow-hidden rounded-[26px] border border-border bg-popover bg-radial-[ellipse_125%_225px_at_top] from-primary/28 to-transparent p-1.5 text-popover-foreground shadow-md outline-none motion-anchored";

export const menuItemClass =
  "relative flex min-h-10 cursor-default select-none items-center gap-3 rounded-xl px-3 py-[7px] text-sm outline-none data-disabled:pointer-events-none data-disabled:opacity-50 data-highlighted:bg-primary/12 data-highlighted:text-primary [&_svg]:size-[17px] [&_svg]:shrink-0 [&_svg]:text-muted-foreground data-highlighted:[&_svg]:text-primary";

/** Destructive items keep the red text and get a red tint when highlighted. */
export const menuDestructiveItemClass =
  "text-destructive-text data-highlighted:bg-destructive/10 data-highlighted:text-destructive-text [&_svg]:text-destructive-text data-highlighted:[&_svg]:text-destructive-text";

/** Checkbox and radio items leave room for their indicator. */
export const menuIndicatorItemClass = "pl-8";

export const menuLabelClass = "px-3 py-1.5 font-medium text-muted-foreground text-xs";

export const menuSeparatorClass = "m-1 h-px bg-border";
