import type { BackgroundEffect } from "../../layout/background/types";

export type SurfaceMaterial =
  | "none"
  | "glass"
  | "frosted"
  | "translucent"
  | "metallic"
  | "iridescent"
  | "floating";
export type SurfaceBorderEffect = "none" | "gradient" | "beam" | "reflective" | "shine";
export type SurfaceLighting = "none" | "ambient" | "directional" | "accent" | "edge";
export type EffectComposition =
  | "none"
  | "editorial"
  | "studio-glass"
  | "premium-beam"
  | "ambient-spotlight"
  | "iridescent-accent";

/** The theme's surface recipes (effect-recipes.css) as props. Card and Background share them. */
export type SurfaceEffectProps = {
  /** A ready composition of `effect`, `lighting`, `material` and `borderEffect`. */
  composition?: EffectComposition;
  /** Atmosphere painted behind the content. Overrides the composition. */
  effect?: BackgroundEffect | "none";
  /** Light across the surface. Overrides the composition. */
  lighting?: SurfaceLighting;
  /** What the surface itself is made of. Overrides the composition. */
  material?: SurfaceMaterial;
  /** Edge treatment. A beam keeps moving unless motion is reduced. Overrides the composition. */
  borderEffect?: SurfaceBorderEffect;
};
