import {
  appearanceOptions,
  type effectIntensities,
  type effectOptions,
} from "@shared/types/appearance";

export {
  appearanceOptions,
  effectIntensities,
  effectOptions,
  themeOptions,
} from "@shared/types/appearance";

export type EffectVariable = keyof typeof effectOptions;
export type EffectIntensity = (typeof effectIntensities)[number];

/** The Figma "Effects / Intensity" and "Motion accessibility" variables, by group. */
export const effectGroups = [
  ["Glow", ["effect-glow-color", "effect-glow-opacity", "effect-glow-blur", "effect-glow-spread"]],
  [
    "Ambient shadow",
    [
      "effect-ambient-shadow-opacity",
      "effect-ambient-shadow-blur",
      "effect-ambient-shadow-y",
      "effect-ambient-shadow-spread",
    ],
  ],
  [
    "Materials",
    [
      "effect-glass-opacity",
      "effect-frosted-opacity",
      "effect-translucent-opacity",
      "effect-glass-blur",
      "effect-frosted-blur",
      "effect-glass-border-opacity",
    ],
  ],
  ["Gradient", ["effect-gradient-angle", "effect-gradient-opacity"]],
  [
    "Border",
    ["effect-border-width", "effect-beam-width", "effect-beam-intensity", "effect-shine-opacity"],
  ],
  ["Pattern", ["effect-pattern-size", "effect-pattern-gap", "effect-pattern-opacity"]],
  ["Mask", ["effect-mask-size", "effect-mask-position", "effect-mask-feather"]],
  [
    "Motion",
    [
      "effect-motion-duration",
      "effect-motion-easing",
      "effect-motion-delay",
      "effect-motion-stagger",
      "effect-motion-translate",
      "effect-motion-scale",
      "effect-motion-rotate",
      "effect-motion-tilt",
      "effect-motion-perspective",
    ],
  ],
  ["Scroll", ["effect-parallax-speed", "effect-reveal-distance"]],
  ["Spring", ["effect-spring-stiffness", "effect-spring-damping", "effect-spring-mass"]],
  [
    "Motion accessibility",
    [
      "effect-allow-motion",
      "effect-allow-parallax",
      "effect-allow-pointer-effects",
      "effect-allow-continuous",
      "effect-duration-multiplier",
      "effect-distance-multiplier",
    ],
  ],
] as const satisfies readonly (readonly [string, readonly EffectVariable[]])[];

export type AppearanceKey = keyof typeof appearanceOptions;
export type AppearanceValue<K extends AppearanceKey> = (typeof appearanceOptions)[K][number];
export type AppearanceValues = { [K in AppearanceKey]?: AppearanceValue<K> };
export type AppearanceMode = AppearanceValue<"mode">;
export type EffectPreference = EffectVariable | "effect-intensity";

export { interfaceThemePresets } from "#theme-presets";

export function isAppearanceKey(key: string): key is AppearanceKey {
  return Object.hasOwn(appearanceOptions, key);
}

export function isAppearanceValue<K extends AppearanceKey>(
  key: K,
  value: unknown,
): value is AppearanceValue<K> {
  const options: readonly string[] = appearanceOptions[key];
  return typeof value === "string" && options.includes(value);
}
