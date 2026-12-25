// Effect overrides: each CSS effect variable a viewer can change, and how the controls group them.

/** Omission inherits the theme's effect. CSS also takes custom values set directly on an element. */
export const effectOptions = {
  "effect-allow-continuous": ["0", "1"],
  "effect-allow-motion": ["0", "1"],
  "effect-allow-parallax": ["0", "1"],
  "effect-allow-pointer-effects": ["0", "1"],
  "effect-ambient-shadow-blur": ["0px", "18px", "45px", "60px"],
  "effect-ambient-shadow-opacity": ["0%", "8%", "13%", "20%"],
  "effect-ambient-shadow-spread": ["-12px", "-8px", "-3px", "0px"],
  "effect-ambient-shadow-y": ["0px", "6px", "20px", "28px"],
  "effect-beam-intensity": ["0%", "55%", "100%"],
  "effect-beam-width": ["0px", "2px", "3px"],
  "effect-border-width": ["0px", "1px", "2px", "3px"],
  "effect-distance-multiplier": ["0", "0.5", "1", "1.5"],
  "effect-duration-multiplier": ["0", "0.5", "1", "1.5"],
  "effect-frosted-blur": ["0px", "12px", "16px", "40px"],
  "effect-frosted-opacity": ["0%", "45%", "68%", "82%"],
  "effect-glass-blur": ["0px", "4px", "12px", "24px"],
  "effect-glass-border-opacity": ["0%", "20%", "40%", "60%"],
  "effect-glass-opacity": ["0%", "20%", "30%", "45%"],
  "effect-glow-blur": ["0px", "8px", "20px", "38px"],
  "effect-glow-color": ["currentColor", "transparent"],
  "effect-glow-opacity": ["0%", "15%", "40%", "75%"],
  "effect-glow-spread": ["0px", "2px"],
  "effect-gradient-angle": ["90deg", "135deg", "180deg"],
  "effect-gradient-opacity": ["0%", "55%", "100%"],
  "effect-mask-feather": ["0%", "20%", "35%", "55%"],
  "effect-mask-position": ["0%", "25%", "50%", "75%", "100%"],
  "effect-mask-size": ["55%", "65%", "85%", "100%"],
  "effect-motion-delay": ["0ms", "60ms", "100ms"],
  "effect-motion-duration": ["0ms", "150ms", "300ms", "500ms"],
  "effect-motion-easing": [
    "linear",
    "cubic-bezier(0.4, 0, 0.2, 1)",
    "cubic-bezier(0.34, 1.56, 0.64, 1)",
  ],
  "effect-motion-perspective": ["300px", "800px", "1200px"],
  "effect-motion-rotate": ["0deg", "1deg", "3deg", "6deg"],
  "effect-motion-scale": ["1", "1.01", "1.03", "1.06"],
  "effect-motion-stagger": ["0ms", "40ms", "80ms", "120ms"],
  "effect-motion-tilt": ["0deg", "3deg", "8deg", "12deg"],
  "effect-motion-translate": ["0px", "2px", "6px", "12px"],
  "effect-parallax-speed": ["0", "0.12", "0.25", "0.4"],
  "effect-pattern-gap": ["16px", "22px", "32px"],
  "effect-pattern-opacity": ["0%", "15%", "32%", "50%"],
  "effect-pattern-size": ["16px", "24px", "32px"],
  "effect-reveal-distance": ["0px", "12px", "24px", "40px"],
  "effect-shine-opacity": ["0%", "55%", "100%"],
  "effect-spring-damping": ["14", "22", "28"],
  "effect-spring-mass": ["0.5", "1", "1.5"],
  "effect-spring-stiffness": ["140", "180", "220"],
  "effect-translucent-opacity": ["0%", "25%", "40%", "55%"],
} as const;

export type EffectVariable = keyof typeof effectOptions;

/** Effect settings that CSS also reads as a variable. Motion limits stay under media queries. */
export const effectStyleKeys = (Object.keys(effectOptions) as EffectVariable[]).filter(
  (key) => !key.startsWith("effect-allow-") && !key.endsWith("-multiplier"),
);

export const effectIntensities = ["none", "subtle", "balanced", "expressive"] as const;
export type EffectIntensity = (typeof effectIntensities)[number];
export type EffectPreference = EffectVariable | "effect-intensity";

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
