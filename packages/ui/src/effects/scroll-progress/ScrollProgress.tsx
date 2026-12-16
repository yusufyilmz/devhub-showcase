"use client";

import { type CSSProperties, useCallback, useState } from "react";

import { cn } from "@shared/theme/cn";

import { useScrollWatch } from "../scroll/useScrollWatch";

export type ScrollProgressProps = { className?: string };

/**
 * A thin bar showing how far through the content the reader is. Put it first inside a scrolling
 * box to follow that box; anywhere else it sits at the top of the page and follows the page.
 */
export function ScrollProgress({ className }: ScrollProgressProps) {
  const [{ boxed, progress }, setState] = useState({ boxed: false, progress: 0 });
  const read = useCallback((scroller: HTMLElement | null) => {
    const root = scroller ?? document.documentElement;
    const max = root.scrollHeight - (scroller ? scroller.clientHeight : window.innerHeight);
    const top = scroller ? scroller.scrollTop : window.scrollY;
    setState({ boxed: Boolean(scroller), progress: max > 0 ? Math.min(1, top / max) : 0 });
  }, []);
  const ref = useScrollWatch<HTMLDivElement>(read);

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none z-50 h-0",
        boxed ? "sticky top-0" : "fixed inset-x-0 top-0",
        className,
      )}
      data-slot="scroll-progress"
      ref={ref}
    >
      <div className="h-1 bg-muted">
        <div
          className="h-full bg-primary"
          data-scroll-progress=""
          style={{ "--scroll-progress": progress } as CSSProperties}
        />
      </div>
    </div>
  );
}
