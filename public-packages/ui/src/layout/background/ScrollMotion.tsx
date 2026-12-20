"use client";

import { useCallback, useRef } from "react";

import { useScrollWatch } from "../../effects/scroll/useScrollWatch";

/**
 * Drives the scroll recipes of the element it is a child of: `data-reveal` waits for the element
 * to be scrolled to, and `data-parallax` layers inside it read `--scroll-top`.
 */
export function ScrollMotion({ parallax, reveal }: { parallax: boolean; reveal: boolean }) {
  const revealed = useRef(false);
  const read = useCallback(
    (scroller: HTMLElement | null, anchor: HTMLSpanElement) => {
      const host = anchor.parentElement;
      if (!host) return;
      const rect = host.getBoundingClientRect();
      const view = scroller?.getBoundingClientRect();
      const top = view?.top ?? 0;
      if (parallax)
        host.style.setProperty("--scroll-top", String(Math.max(0, Math.round(top - rect.top))));
      if (!reveal || revealed.current) return;
      // Anything already above the fold counts, so a jump past it still reveals it.
      if (rect.top < (view?.bottom ?? window.innerHeight) - Math.min(rect.height * 0.2, 80)) {
        revealed.current = true;
        delete host.dataset.seen;
      } else host.dataset.seen = "false";
    },
    [parallax, reveal],
  );
  return <span aria-hidden="true" hidden ref={useScrollWatch<HTMLSpanElement>(read)} />;
}
