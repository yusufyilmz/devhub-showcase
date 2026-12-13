"use client";

import { useEffect, useRef } from "react";

export function BackgroundCursorMask() {
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const layers = anchor.current?.parentElement;
    const background = layers?.parentElement;
    if (!layers || !background) {
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reset = () => {
      layers.style.removeProperty("--background-cursor-x");
      layers.style.removeProperty("--background-cursor-y");
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || reducedMotion.matches) {
        return;
      }

      const { height, left, top, width } = layers.getBoundingClientRect();
      if (width > 0 && height > 0) {
        layers.style.setProperty(
          "--background-cursor-x",
          `${((event.clientX - left) / width) * 100}%`,
        );
        layers.style.setProperty(
          "--background-cursor-y",
          `${((event.clientY - top) / height) * 100}%`,
        );
      }
    };

    background.addEventListener("pointermove", move, { passive: true });
    background.addEventListener("pointerleave", reset);
    reducedMotion.addEventListener("change", reset);

    return () => {
      background.removeEventListener("pointermove", move);
      background.removeEventListener("pointerleave", reset);
      reducedMotion.removeEventListener("change", reset);
      reset();
    };
  }, []);

  return <span hidden ref={anchor} />;
}
