import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "@shared/theme/cn";

export interface ScrollAreaProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  children?: ReactNode;
  /**
   * Accessible name for the scrollable region. Set it when the content is meaningful on its own.
   * The viewport is always focusable so keyboard users can scroll it.
   */
  viewportLabel?: string;
}

/**
 * Vertical scroll container with native scrolling. Set a height through `className`,
 * for example `h-64`, so the viewport has something to scroll within.
 */
export function ScrollArea({ children, className, viewportLabel, ...props }: ScrollAreaProps) {
  return (
    <div
      {...props}
      className={cn(
        "relative flex min-h-0 min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-card text-card-foreground",
        className,
      )}
    >
      <div
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain rounded-[inherit] outline-none focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-ring/50"
        // biome-ignore lint/a11y/noNoninteractiveTabindex: scrollable regions must be keyboard reachable so users can scroll them.
        tabIndex={0}
        {...(viewportLabel ? { "aria-label": viewportLabel, role: "region" } : {})}
      >
        {children}
      </div>
    </div>
  );
}
