"use client";

import type { ComponentProps, ReactNode } from "react";

import { cn } from "cn";
import { Tooltip as TooltipPrimitive } from "radix-ui";

import { usePortalScope } from "../portal-scope";

export type TooltipProps = ComponentProps<typeof TooltipPrimitive.Root> & {
  /** Milliseconds before the tooltip opens on hover. Defaults to 300. */
  delayDuration?: number;
};

/**
 * Root of a tooltip. Includes its own provider, so a single tooltip works without app setup.
 * Wrap several tooltips in one `TooltipProvider` to share the open delay.
 */
export function Tooltip({ delayDuration = 300, ...props }: TooltipProps) {
  return (
    <TooltipPrimitive.Provider delayDuration={delayDuration}>
      <TooltipPrimitive.Root {...props} />
    </TooltipPrimitive.Provider>
  );
}

export const TooltipProvider = TooltipPrimitive.Provider;
export const TooltipTrigger = TooltipPrimitive.Trigger;

export type TooltipContentProps = {
  /** Short text that names the trigger. Keep it to a few words. */
  children: ReactNode;
  side?: "top" | "right" | "bottom" | "left";
  /** Gap between trigger and tooltip, in pixels. Defaults to 6. */
  sideOffset?: number;
  className?: string;
};

/** A short label that appears on hover or keyboard focus. Radix hides it on Escape or pointer leave. */
export function TooltipContent({
  children,
  side = "top",
  sideOffset = 6,
  className,
}: TooltipContentProps) {
  const portal = usePortalScope();
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        className={cn(
          "z-50 inline-flex items-center rounded-md bg-foreground px-3 py-1.5 text-xs leading-4 text-background motion-anchored",
          className,
          portal.className,
        )}
        data-slot="tooltip-content"
        side={side}
        sideOffset={sideOffset}
        {...portal.attributes}
      >
        {children}
        <TooltipPrimitive.Arrow className="fill-foreground" height={6} width={11} />
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  );
}
