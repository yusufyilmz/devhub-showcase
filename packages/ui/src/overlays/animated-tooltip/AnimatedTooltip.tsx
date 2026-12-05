"use client";

import { Fragment, isValidElement, type PointerEvent, useState } from "react";

import { cn } from "cn";
import { useReducedMotion } from "framer-motion";

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../../components/tooltip";
import type { AnimatedTooltipProps } from "./types";

export function AnimatedTooltip({
  content,
  children,
  className,
  contentClassName,
  delay,
  disabled = false,
  followCursor = false,
  placement = "top",
  offset = 8,
  arrow = true,
}: AnimatedTooltipProps) {
  const [alignOffset, setAlignOffset] = useState<number | null>(null);
  const reducedMotion = useReducedMotion();
  const trackPointer = followCursor && !reducedMotion;

  if (
    disabled ||
    content === null ||
    content === undefined ||
    content === false ||
    content === ""
  ) {
    return <>{children}</>;
  }

  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const horizontal = placement === "top" || placement === "bottom";
    const rtl = horizontal && getComputedStyle(event.currentTarget).direction === "rtl";
    const delta = horizontal
      ? rtl
        ? bounds.right - event.clientX
        : event.clientX - bounds.left
      : event.clientY - bounds.top;
    setAlignOffset(Math.round(delta));
  }

  return (
    <TooltipProvider>
      <Tooltip delayDuration={delay}>
        <TooltipTrigger
          asChild
          className={className}
          {...(trackPointer
            ? { onPointerLeave: () => setAlignOffset(null), onPointerMove: handlePointerMove }
            : {})}
        >
          {isValidElement(children) && children.type !== Fragment ? (
            children
          ) : (
            // biome-ignore lint/a11y/noNoninteractiveTabindex: Text-only triggers need a focus target for the hint.
            <span tabIndex={0}>{children}</span>
          )}
        </TooltipTrigger>
        <TooltipContent
          align={trackPointer && alignOffset !== null ? "start" : "center"}
          alignOffset={trackPointer ? (alignOffset ?? 0) : 0}
          className={cn(
            !(arrow && !trackPointer) && "[&>span:last-child]:hidden",
            contentClassName,
          )}
          side={placement}
          sideOffset={offset}
        >
          {content}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
