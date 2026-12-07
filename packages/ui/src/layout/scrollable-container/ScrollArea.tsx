"use client";

import type * as React from "react";

import * as ScrollAreaPrimitive from "@radix-ui/react-scroll-area";
import { cn } from "cn";

import { scrollAreaStyles } from "./styles";

function ScrollArea({
  className,
  children,
  density = "default",
  ...props
}: React.ComponentProps<typeof ScrollAreaPrimitive.Root> & { density?: "default" | "compact" }) {
  return (
    <ScrollAreaPrimitive.Root
      className={cn(scrollAreaStyles.scrollArea, className)}
      data-slot="scroll-area"
      {...props}
    >
      <ScrollAreaPrimitive.Viewport
        className={scrollAreaStyles.element1}
        data-slot="scroll-area-viewport"
      >
        {children}
      </ScrollAreaPrimitive.Viewport>
      <ScrollBar
        className={
          density === "compact"
            ? "w-1 border-0 p-0 [&_[data-slot=scroll-area-thumb]]:bg-muted-foreground"
            : undefined
        }
      />
      <ScrollAreaPrimitive.Corner />
    </ScrollAreaPrimitive.Root>
  );
}

function ScrollBar({
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<typeof ScrollAreaPrimitive.ScrollAreaScrollbar>) {
  return (
    <ScrollAreaPrimitive.ScrollAreaScrollbar
      className={cn(
        scrollAreaStyles.scrollBar,
        orientation === "vertical" && scrollAreaStyles.scrollBar2,
        orientation === "horizontal" && scrollAreaStyles.scrollBar3,
        className,
      )}
      data-slot="scroll-area-scrollbar"
      orientation={orientation}
      {...props}
    >
      <ScrollAreaPrimitive.ScrollAreaThumb
        className={scrollAreaStyles.element2}
        data-slot="scroll-area-thumb"
      />
    </ScrollAreaPrimitive.ScrollAreaScrollbar>
  );
}

export { ScrollArea, ScrollBar };
