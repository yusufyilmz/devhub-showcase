"use client";

import type { ComponentProps } from "react";

import { cn } from "cn";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";

import { Card } from "./card";

export function CardSpotlight({
  backdrop,
  children,
  className,
  color = "var(--primary)",
  onPointerMove,
  radius = 220,
  ...props
}: ComponentProps<typeof Card> & {
  color?: string;
  radius?: number;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const background = useMotionTemplate`radial-gradient(${radius}px circle at ${x}px ${y}px, ${color}, transparent 75%)`;

  return (
    <Card
      {...props}
      backdrop={backdrop}
      className={cn(
        "group/spotlight isolate overflow-hidden border-border/70 py-0 shadow-[0_16px_40px_color-mix(in_srgb,var(--foreground)_6%,transparent)] [--pattern-ink:color-mix(in_srgb,currentColor_12%,transparent)]",
        className,
      )}
      onPointerMove={(event) => {
        onPointerMove?.(event);
        if (event.defaultPrevented || event.pointerType === "touch") return;
        const { left, top } = event.currentTarget.getBoundingClientRect();
        x.set(event.clientX - left);
        y.set(event.clientY - top);
      }}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 motion-safe:transition-opacity motion-safe:duration-300 motion-safe:[@media(pointer:fine)]:group-hover/spotlight:opacity-50"
        style={{ background }}
      />
      {children}
    </Card>
  );
}
