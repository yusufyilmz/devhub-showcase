"use client";

import { type CSSProperties, useEffect, useRef } from "react";

import { cn } from "cn";

import { gridClass, layerBase, maskWindow } from "./styles";

/**
 * Mask that follows the mouse across its Background. Touch, reduced motion and
 * no-JS render keep the centre position, so the mask degrades to the fixed spotlight.
 */
export function CursorSpotlight({
  radius = "35%",
  x = "50%",
  y = "50%",
}: {
  radius?: string;
  x?: string;
  y?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = ref.current;
    const root = layer?.parentElement;
    if (!layer || !root) {
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const setPosition = (x: string, y: string) => {
      layer.style.setProperty("--background-mask-x", x);
      layer.style.setProperty("--background-mask-y", y);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || reducedMotion.matches) {
        return;
      }
      const { height, left, top, width } = root.getBoundingClientRect();
      if (width > 0 && height > 0) {
        setPosition(
          `${((event.clientX - left) / width) * 100}%`,
          `${((event.clientY - top) / height) * 100}%`,
        );
      }
    };
    const reset = () => setPosition(x, y);

    root.addEventListener("pointermove", move, { passive: true });
    root.addEventListener("pointerleave", reset);
    return () => {
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", reset);
    };
  }, [x, y]);

  return (
    <div
      aria-hidden="true"
      className={cn(layerBase, gridClass.regular, maskWindow)}
      data-layer="mask"
      data-mask="cursor-spotlight"
      ref={ref}
      style={
        {
          "--background-mask-radius": radius,
          "--background-mask-x": x,
          "--background-mask-y": y,
        } as CSSProperties
      }
    />
  );
}
