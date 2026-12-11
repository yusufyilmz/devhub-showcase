"use client";

import { type PointerEvent, type ReactElement, type ReactNode, useState } from "react";

import { cn } from "cn";
import { Tooltip as TooltipPrimitive } from "radix-ui";

import { useMotionPreference } from "../../motion/useMotionPreference";
import { useThemeScope } from "../../theme/theme-scope/context";

export type AnimatedTooltipPlacement = "top" | "bottom" | "left" | "right";

export type AnimatedTooltipProps = {
  /** A single element that receives focus and hover, such as a button. */
  children: ReactElement;
  /** Short, plain text describing the trigger. */
  content: ReactNode;
  placement?: AnimatedTooltipPlacement;
  /** Shows a pointer-shaped arrow that points at the trigger. Defaults to true. */
  arrow?: boolean;
  /** Keeps the tooltip beside the pointer along the trigger's edge instead of centred on it. */
  followPointer?: boolean;
  /** Turns the tooltip off and renders the trigger alone. */
  disabled?: boolean;
  /** Milliseconds before the tooltip opens on hover. Focus opens it at once. */
  delay?: number;
  /** Distance in pixels between the trigger and the tooltip. */
  offset?: number;
  /** Controls visibility. Leave it out to let hover and focus open the tooltip. */
  open?: boolean;
  className?: string;
};

/**
 * A short label that fades in beside a trigger on hover or focus. It is anchored to the trigger by
 * default, or follows the pointer along the trigger's edge when `followPointer` is set. Escape
 * dismisses it. Portal content spreads the theme scope of the page that opened it.
 */
export function AnimatedTooltip({
  children,
  content,
  placement = "top",
  arrow = true,
  followPointer = false,
  disabled = false,
  delay = 300,
  offset = 8,
  open,
  className,
}: AnimatedTooltipProps) {
  const scope = useThemeScope();
  const { transitions } = useMotionPreference();
  const [alignOffset, setAlignOffset] = useState<number | null>(null);
  const tracksPointer = followPointer && transitions && alignOffset !== null;

  if (
    disabled ||
    content === null ||
    content === undefined ||
    content === false ||
    content === ""
  ) {
    return children;
  }

  const horizontal = placement === "top" || placement === "bottom";

  function trackPointer(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    setAlignOffset(
      Math.round(horizontal ? event.clientX - bounds.left : event.clientY - bounds.top),
    );
  }

  return (
    <TooltipPrimitive.Provider delayDuration={delay}>
      <TooltipPrimitive.Root open={open}>
        <TooltipPrimitive.Trigger
          asChild
          onPointerLeave={followPointer ? () => setAlignOffset(null) : undefined}
          onPointerMove={followPointer && transitions ? trackPointer : undefined}
        >
          {children}
        </TooltipPrimitive.Trigger>
        <TooltipPrimitive.Portal>
          <TooltipPrimitive.Content
            {...scope}
            align={tracksPointer ? "start" : "center"}
            alignOffset={tracksPointer ? alignOffset : undefined}
            className={cn(
              "z-50 rounded-md bg-foreground px-3 py-1.5 text-background text-xs motion-anchored",
              className,
            )}
            data-slot="animated-tooltip"
            side={placement}
            sideOffset={offset}
          >
            {content}
            {arrow ? (
              <TooltipPrimitive.Arrow
                className="fill-foreground"
                data-slot="animated-tooltip-arrow"
                height={6}
                width={11}
              />
            ) : null}
          </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
      </TooltipPrimitive.Root>
    </TooltipPrimitive.Provider>
  );
}
