"use client";

import { useEffect, useRef } from "react";

const glowClassName =
  "pointer-events-none fixed top-0 left-0 z-20 size-[clamp(10rem,24vw,16rem)] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--primary)_10%,transparent),transparent_68%)] opacity-0 motion-reduce:hidden motion-safe:transition-opacity";

export function MouseCircle() {
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = glow.current;
    if (!node) return;

    const motion = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const hide = () => {
      node.style.opacity = "0";
    };
    const move = (event: PointerEvent) => {
      if (!motion.matches || event.pointerType !== "mouse") return;
      node.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
      node.style.opacity = "1";
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    motion.addEventListener("change", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      motion.removeEventListener("change", hide);
    };
  }, []);

  return <div aria-hidden="true" className={glowClassName} data-slot="mouse-circle" ref={glow} />;
}
