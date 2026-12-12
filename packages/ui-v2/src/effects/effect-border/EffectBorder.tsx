import "./effect-border.css";

import type { ComponentProps } from "react";

import { cn } from "cn";

import { type EffectBorderName, effectBorderStyles } from "./styles";

export type EffectBorderProps = Omit<ComponentProps<"div">, "children"> & {
  /** Edge or shine treatment. Default: `none` (renders nothing). */
  effect?: EffectBorderName;
};

/**
 * Decorative border and shine overlay. Put it last inside a `relative` container: it covers the
 * container, follows its radius and lets every click through. Reduced motion stops the beam
 * and hides the shine.
 */
export function EffectBorder({ className, effect = "none", ...props }: EffectBorderProps) {
  if (effect === "none") return null;
  return (
    <div
      aria-hidden="true"
      className={cn(effectBorderStyles.root, className)}
      data-border-effect={effect}
      data-slot="effect-border"
      {...props}
    />
  );
}
