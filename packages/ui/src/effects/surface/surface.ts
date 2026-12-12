import type {
  EffectComposition,
  SurfaceBorderEffect,
  SurfaceEffectProps,
  SurfaceLighting,
  SurfaceMaterial,
} from "./types";

export const surfaceMaterials = [
  "none",
  "glass",
  "frosted",
  "translucent",
  "metallic",
  "iridescent",
  "floating",
] as const satisfies readonly SurfaceMaterial[];
export const surfaceBorderEffects = [
  "none",
  "gradient",
  "beam",
  "reflective",
  "shine",
] as const satisfies readonly SurfaceBorderEffect[];
export const surfaceLightings = [
  "none",
  "ambient",
  "directional",
  "accent",
  "edge",
] as const satisfies readonly SurfaceLighting[];

type ResolvedSurface = Required<Omit<SurfaceEffectProps, "composition">>;

export const effectCompositions = {
  "ambient-spotlight": {
    borderEffect: "none",
    effect: "orbs",
    lighting: "accent",
    material: "none",
  },
  editorial: {
    borderEffect: "gradient",
    effect: "aurora",
    lighting: "ambient",
    material: "translucent",
  },
  "iridescent-accent": {
    borderEffect: "reflective",
    effect: "mesh",
    lighting: "none",
    material: "iridescent",
  },
  "premium-beam": {
    borderEffect: "beam",
    effect: "spotlight",
    lighting: "edge",
    material: "frosted",
  },
  "studio-glass": {
    borderEffect: "gradient",
    effect: "mesh",
    lighting: "directional",
    material: "glass",
  },
} as const satisfies Record<Exclude<EffectComposition, "none">, ResolvedSurface>;

export const effectCompositionNames = [
  "editorial",
  "studio-glass",
  "premium-beam",
  "ambient-spotlight",
  "iridescent-accent",
] as const satisfies readonly Exclude<EffectComposition, "none">[];

/** An explicit prop, including `"none"`, wins over the composition. */
export function resolveSurface({
  composition = "none",
  borderEffect,
  effect,
  lighting,
  material,
}: SurfaceEffectProps): ResolvedSurface {
  const base: Partial<ResolvedSurface> =
    composition === "none" ? {} : effectCompositions[composition];
  return {
    borderEffect: borderEffect ?? base.borderEffect ?? "none",
    effect: effect ?? base.effect ?? "none",
    lighting: lighting ?? base.lighting ?? "none",
    material: material ?? base.material ?? "none",
  };
}

/**
 * Attributes for the surface element. Edge light is a box shadow, so it sits here; the other
 * lights are images and go on their own layer, where they cannot replace a material.
 */
export function surfaceAttributes({ borderEffect, lighting, material }: ResolvedSurface) {
  return {
    "data-border-effect": borderEffect === "none" ? undefined : borderEffect,
    // Looping is off by default; asking for a beam opts this surface in.
    "data-effect-allow-continuous": borderEffect === "beam" ? "1" : undefined,
    "data-lighting": lighting === "edge" ? lighting : undefined,
    "data-material": material === "none" ? undefined : material,
  };
}
