"use client";

import type { ComponentProps, ReactNode } from "react";

import * as HoverCardPrimitive from "@radix-ui/react-hover-card";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

import { useThemeScope } from "../../theme/theme-scope/context";

export const HoverCard = HoverCardPrimitive.Root;
export const HoverCardTrigger = HoverCardPrimitive.Trigger;

const contentVariants = cva(
  "z-50 flex flex-col gap-(--spacing-s) rounded-xl border border-border bg-popover p-(--spacing-md) text-popover-foreground shadow-lg outline-none motion-anchored",
  {
    defaultVariants: { width: "default" },
    variants: {
      width: {
        default: "w-64",
        wide: "w-96",
      },
    },
  },
);

export type HoverCardContentProps = VariantProps<typeof contentVariants> &
  Omit<ComponentProps<typeof HoverCardPrimitive.Content>, "children"> & {
    children?: ReactNode;
  };

/**
 * Preview content that opens when a trigger is hovered or focused, for example a profile
 * summary behind a name. Radix waits before opening and closes on Escape or pointer leave.
 * Portal content spreads the theme scope so it keeps the scope of the page that opened it.
 */
export function HoverCardContent({
  className,
  side = "top",
  sideOffset = 6,
  width,
  children,
  ...props
}: HoverCardContentProps) {
  const scope = useThemeScope();
  return (
    <HoverCardPrimitive.Portal>
      <HoverCardPrimitive.Content
        {...scope}
        className={cn(contentVariants({ width }), className)}
        data-slot="hover-card-content"
        data-width={width ?? "default"}
        side={side}
        sideOffset={sideOffset}
        {...props}
      >
        {children}
      </HoverCardPrimitive.Content>
    </HoverCardPrimitive.Portal>
  );
}
