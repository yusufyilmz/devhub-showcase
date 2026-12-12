import "./effect-material.css";

import type { ComponentProps } from "react";

import { cn } from "cn";

import { type EffectMaterialName, effectMaterialStyles } from "./styles";

export type EffectMaterialProps = Omit<ComponentProps<"div">, "children"> & {
  /** Surface finish behind the content. Default: `none` (renders nothing). */
  material?: EffectMaterialName;
};

/**
 * Decorative material layer. Put it first inside a `relative isolate` container: it fills the
 * container, follows its radius and stays behind the content. Keep text on its own layer.
 */
export function EffectMaterial({ className, material = "none", ...props }: EffectMaterialProps) {
  if (material === "none") return null;
  return (
    <div
      aria-hidden="true"
      className={cn(effectMaterialStyles.root, className)}
      data-material={material}
      data-slot="effect-material"
      {...props}
    />
  );
}
