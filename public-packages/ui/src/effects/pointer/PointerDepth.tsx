"use client";

import "./pointer-depth.css";

import { type HTMLAttributes, type PointerEvent, useRef } from "react";

import { cn } from "../../styles/cn";

export type PointerDepthProps = HTMLAttributes<HTMLDivElement> & {
  /** `tilt` turns the content toward the pointer in 3D. `magnetic` pulls it a little way over. */
  mode?: "magnetic" | "tilt";
  /** Light that follows the pointer: a soft `glare` or shifting `foil` bands. */
  sheen?: "foil" | "glare" | "none";
};

const offset = (position: number, start: number, size: number) =>
  String(Math.round(Math.max(-1, Math.min(1, ((position - start) / size) * 2 - 1)) * 1000) / 1000);

/**
 * Gives its content depth under a mouse or pen (data-pointer in effects/interactions.css). Touch,
 * reduced motion and the theme's pointer switch leave it still.
 */
export function PointerDepth({
  children,
  className,
  mode = "tilt",
  onPointerLeave,
  onPointerMove,
  sheen = "none",
  ...props
}: PointerDepthProps) {
  const layer = useRef<HTMLDivElement>(null);

  // The stage holds still and listens, so the moving layer cannot slide out from under the pointer.
  const follow = (event: PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(event);
    const node = layer.current;
    if (!node || event.pointerType === "touch") return;
    const box = event.currentTarget.getBoundingClientRect();
    node.style.setProperty("--pointer-x", offset(event.clientX, box.left, box.width));
    node.style.setProperty("--pointer-y", offset(event.clientY, box.top, box.height));
    node.setAttribute("data-pointer-active", "");
  };
  const rest = (event: PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(event);
    layer.current?.style.removeProperty("--pointer-x");
    layer.current?.style.removeProperty("--pointer-y");
    layer.current?.removeAttribute("data-pointer-active");
  };

  return (
    <div
      {...props}
      className={cn("min-w-0", className)}
      data-tilt-stage=""
      onPointerLeave={rest}
      onPointerMove={follow}
    >
      <div className="relative h-full rounded-xl" data-pointer={mode} ref={layer}>
        {children}
        {sheen !== "none" && <span aria-hidden="true" data-sheen={sheen} />}
      </div>
    </div>
  );
}
