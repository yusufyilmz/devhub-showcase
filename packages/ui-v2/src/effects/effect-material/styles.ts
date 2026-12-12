/** Every value comes from the Figma `Effects / Proposed / Material` variants. */
export const effectMaterials = [
  "none",
  "glass",
  "frosted",
  "translucent",
  "metallic",
  "iridescent",
] as const;

export type EffectMaterialName = (typeof effectMaterials)[number];

/** Fills the nearest positioned parent and follows its corner radius. */
export const effectMaterialStyles = {
  root: "pointer-events-none absolute inset-0 -z-10 rounded-[inherit]",
} as const;
