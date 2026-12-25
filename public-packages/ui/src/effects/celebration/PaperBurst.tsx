"use client";

import { useEffect, useRef } from "react";

import { useMotionPreference } from "../../motion/useMotionPreference";
import { cn } from "../../styles/cn";

export type PaperBurstProps = {
  /** Change it to throw another burst, for example by adding one. `0` throws nothing. */
  burst: number;
  /** Pieces of paper in one burst. */
  count?: number;
  className?: string;
};

const colors = ["--primary", "--chart-1", "--chart-2", "--chart-3", "--chart-4", "--chart-5"];
const lifetime = 2400;
const gravity = 900;

/**
 * Confetti in the theme's colours, thrown from the middle of its parent, which must be positioned.
 * Decoration only: say what happened in text too. Reduced motion throws nothing.
 */
export function PaperBurst({ burst, className, count = 80 }: PaperBurstProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const { decorative } = useMotionPreference();

  useEffect(() => {
    const node = canvas.current;
    if (!node || !burst || !decorative) return;
    const context = node.getContext("2d");
    if (!context) return;

    const { height, width } = node.getBoundingClientRect();
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    node.width = width * ratio;
    node.height = height * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);

    const theme = getComputedStyle(node);
    const palette = colors.map((name) => theme.getPropertyValue(name).trim() || theme.color);
    const pieces = Array.from({ length: count }, (_, piece) => {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.1;
      const speed = 260 + Math.random() * 340;
      return {
        color: palette[piece % palette.length] as string,
        size: 6 + Math.random() * 5,
        spin: (Math.random() - 0.5) * 12,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
      };
    });

    let frame = 0;
    let start: number | undefined;
    const draw = (now: number) => {
      start ??= now;
      const age = now - start;
      context.clearRect(0, 0, width, height);
      if (age >= lifetime) return;
      const time = age / 1000;
      // Air slows the pieces, so they flutter down instead of falling like stones.
      const travel = (1 - Math.exp(-2 * time)) / 2;
      const fall = (gravity / 2) * (time - travel);
      context.globalAlpha = Math.min(1, (lifetime - age) / 600);
      for (const { color, size, spin, vx, vy } of pieces) {
        context.save();
        context.translate(width / 2 + vx * travel, height / 2 + vy * travel + fall);
        context.rotate(spin * time);
        context.scale(1, Math.cos(spin * time * 1.6));
        context.fillStyle = color;
        context.fillRect(-size / 2, -size / 4, size, size / 2);
        context.restore();
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      context.clearRect(0, 0, width, height);
    };
  }, [burst, count, decorative]);

  return (
    // biome-ignore lint/a11y/noAriaHiddenOnFocusable: a canvas with no tabindex cannot take focus.
    <canvas
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
      ref={canvas}
    />
  );
}
