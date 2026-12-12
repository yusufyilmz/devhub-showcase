"use client";

import type { ReactNode } from "react";

import { Popover as PopoverPrimitive } from "radix-ui";

import { cn } from "../../theme/cn";
import { menuShadow } from "../menu-styles";
import { usePortalScope } from "../portal-scope";

export const Popover = PopoverPrimitive.Root;
export const PopoverTrigger = PopoverPrimitive.Trigger;
export const PopoverClose = PopoverPrimitive.Close;

export type PopoverContentProps = {
  /** Optional heading inside the panel. */
  title?: string;
  /** Optional supporting text under the heading. */
  description?: string;
  /** Side of the trigger the panel opens on. Defaults to bottom. */
  side?: "top" | "right" | "bottom" | "left";
  /** Alignment along that side. Defaults to center. */
  align?: "start" | "center" | "end";
  /** Gap between trigger and panel, in pixels. Defaults to 6. */
  sideOffset?: number;
  children?: ReactNode;
  className?: string;
};

/**
 * A floating panel anchored to its trigger. Radix moves focus into the panel, closes on Escape or
 * an outside click, and returns focus to the trigger. Portal content spreads the theme scope.
 */
export function PopoverContent({
  title,
  description,
  side = "bottom",
  align = "center",
  sideOffset = 6,
  children,
  className,
}: PopoverContentProps) {
  const portal = usePortalScope();
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        align={align}
        aria-label={title}
        className={cn(
          "z-50 flex w-72 flex-col gap-sm rounded-md border border-border bg-popover p-md text-popover-foreground outline-none motion-anchored",
          menuShadow,
          className,
          portal.className,
        )}
        data-slot="popover-content"
        side={side}
        sideOffset={sideOffset}
        {...portal.attributes}
      >
        {title ? <p className="font-medium text-sm text-popover-foreground">{title}</p> : null}
        {description ? <p className="text-muted-foreground text-sm">{description}</p> : null}
        {children}
      </PopoverPrimitive.Content>
    </PopoverPrimitive.Portal>
  );
}
