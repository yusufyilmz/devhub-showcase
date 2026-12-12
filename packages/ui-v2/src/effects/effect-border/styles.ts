/**
 * From the Figma `Effects / Proposed / Border & Shine` variants. Figma's "Beam start/end" and
 * "Shine start/end" are two frames of one animation, so each is a single value here.
 */
export const effectBorders = ["none", "gradient", "beam", "reflective", "shine"] as const;

export type EffectBorderName = (typeof effectBorders)[number];

/** Sits over the content, follows the parent's radius and never takes the pointer. */
export const effectBorderStyles = {
  root: "pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-[inherit]",
} as const;
