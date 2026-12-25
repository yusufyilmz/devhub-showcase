"use client";

import "../background/background.css";

import { type CSSProperties, useEffect, useRef } from "react";

import { layerBase, maskGrid, maskWindow } from "../../layout/background/styles";
import { useMotionPreference } from "../../motion/useMotionPreference";
import { cn } from "../../styles/cn";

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
  const { decorative } = useMotionPreference();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = ref.current;
    const root = layer?.parentElement;
    if (!layer || !root) {
      return;
    }

    const setPosition = (x: string, y: string) => {
      layer.style.setProperty("--background-mask-x", x);
      layer.style.setProperty("--background-mask-y", y);
    };
    const reset = () => setPosition(x, y);
    reset();
    if (!decorative) return;
    const move = (event: PointerEvent) => {
      if (
        event.pointerType !== "mouse" ||
        root.closest("[data-animation]")?.getAttribute("data-animation") === "none"
      ) {
        reset();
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
    root.addEventListener("pointermove", move, { passive: true });
    root.addEventListener("pointerleave", reset);
    return () => {
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", reset);
    };
  }, [decorative, x, y]);

  return (
    <div
      aria-hidden="true"
      className={cn(layerBase, maskGrid, maskWindow)}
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
