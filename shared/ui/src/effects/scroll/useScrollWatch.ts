"use client";

import { useEffect, useRef } from "react";

/** The nearest ancestor that scrolls vertically. `null` means the page does the scrolling. */
function findScroller(node: Element) {
  for (let current = node.parentElement; current; current = current.parentElement) {
    if (current === document.body || current === document.documentElement) return null;
    if (/auto|scroll/.test(getComputedStyle(current).overflowY)) return current;
  }
  return null;
}

/**
 * Calls `read` now, on every scroll and on resize, for whatever scrolls around the element the
 * returned ref is put on. Wrap `read` in `useCallback`.
 */
export function useScrollWatch<T extends HTMLElement>(
  read: (scroller: HTMLElement | null, anchor: T) => void,
) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const anchor = ref.current;
    if (!anchor) return;
    const scroller = findScroller(anchor);
    const run = () => read(scroller, anchor);
    const target = scroller ?? window;
    run();
    target.addEventListener("scroll", run, { passive: true });
    window.addEventListener("resize", run);
    return () => {
      target.removeEventListener("scroll", run);
      window.removeEventListener("resize", run);
    };
  }, [read]);
  return ref;
}
