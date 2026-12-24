"use client";

import {
  type ComponentProps,
  createContext,
  type PointerEvent,
  type ReactNode,
  useContext,
  useState,
} from "react";

import { Tooltip as TooltipPrimitive } from "radix-ui";

import { useMotionPreference } from "../../motion/useMotionPreference";
import { cn } from "../../styles/cn";
import { usePortalScope } from "../usePortalScope";

type PointerOffset = { x: number; y: number };

const TooltipPointerContext = createContext<{
  offset: PointerOffset | null;
  setOffset: (offset: PointerOffset | null) => void;
} | null>(null);

export type TooltipProps = ComponentProps<typeof TooltipPrimitive.Root> & {
  /** Milliseconds before the tooltip opens on hover. Defaults to 300. */
  delayDuration?: number;
  /** Follow the pointer along the trigger edge when motion is enabled. */
  followPointer?: boolean;
  /** Hide the tooltip while keeping its trigger interactive. */
  disabled?: boolean;
};

/**
 * Root of a tooltip. Includes its own provider, so a single tooltip works without app setup.
 * Wrap several tooltips in one `TooltipProvider` to share the open delay.
 */
export function Tooltip({
  delayDuration = 300,
  followPointer = false,
  disabled = false,
  defaultOpen = false,
  open,
  onOpenChange,
  ...props
}: TooltipProps) {
  const [offset, setOffset] = useState<PointerOffset | null>(null);
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  return (
    <TooltipPointerContext value={followPointer && !disabled ? { offset, setOffset } : null}>
      <TooltipPrimitive.Provider delayDuration={delayDuration}>
        <TooltipPrimitive.Root
          {...props}
          onOpenChange={(nextOpen) => {
            if (disabled) return;
            if (open === undefined) setUncontrolledOpen(nextOpen);
            onOpenChange?.(nextOpen);
          }}
          open={!disabled && (open ?? uncontrolledOpen)}
        />
      </TooltipPrimitive.Provider>
    </TooltipPointerContext>
  );
}

export const TooltipProvider = TooltipPrimitive.Provider;
export function TooltipTrigger({
  onPointerLeave,
  onPointerMove,
  ...props
}: ComponentProps<typeof TooltipPrimitive.Trigger>) {
  const pointer = useContext(TooltipPointerContext);
  const { transitions } = useMotionPreference();

  function trackPointer(event: PointerEvent<HTMLButtonElement>) {
    onPointerMove?.(event);
    if (event.defaultPrevented || !pointer || !transitions) return;
    if (event.pointerType === "touch") {
      pointer.setOffset(null);
      return;
    }
    const bounds = event.currentTarget.getBoundingClientRect();
    pointer.setOffset({
      x: Math.round(event.clientX - bounds.left),
      y: Math.round(event.clientY - bounds.top),
    });
  }

  return (
    <TooltipPrimitive.Trigger
      {...props}
      onPointerLeave={(event) => {
        pointer?.setOffset(null);
        onPointerLeave?.(event);
      }}
      onPointerMove={pointer ? trackPointer : onPointerMove}
    />
  );
}

export type TooltipContentProps = {
  /** Short text that names the trigger. Keep it to a few words. */
  children: ReactNode;
  side?: "top" | "right" | "bottom" | "left";
  /** Gap between trigger and tooltip, in pixels. Defaults to 6. */
  sideOffset?: number;
  /** Shows an arrow pointing at the trigger. Defaults to true. */
  arrow?: boolean;
  className?: string;
};

/** A short label that appears on hover or keyboard focus. Radix hides it on Escape or pointer leave. */
export function TooltipContent({
  children,
  side = "top",
  sideOffset = 6,
  arrow = true,
  className,
}: TooltipContentProps) {
  const portal = usePortalScope();
  const pointer = useContext(TooltipPointerContext);
  const { transitions } = useMotionPreference();
  const offset = transitions ? pointer?.offset : null;
  const horizontal = side === "top" || side === "bottom";
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        align={offset ? "start" : "center"}
        alignOffset={offset ? (horizontal ? offset.x : offset.y) : undefined}
        className={cn(
          "z-50 inline-flex items-center rounded-md bg-foreground px-sm py-1.5 text-xs leading-4 text-background shadow-lg motion-anchored",
          className,
          portal.className,
        )}
        data-slot="tooltip-content"
        side={side}
        sideOffset={sideOffset}
        {...portal.attributes}
      >
        {children}
        {arrow && <TooltipPrimitive.Arrow className="fill-foreground" height={6} width={11} />}
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  );
}
