// Every saved appearance setting and its allowed values. Single effect overrides are in effects.ts.
import { effectIntensities, effectOptions } from "./effects";

const colors = [
  "white",
  "sand",
  "gray",
  "slate",
  "red",
  "orange",
  "yellow",
  "moss",
  "green",
  "emerald",
  "aqua",
  "cyan",
  "blue",
  "indigo",
  "violet",
  "magenta",
  "pink",
] as const;

// The groups match the panel's tabs. Retired names are in preferences.ts, not here.
const colorOptions = {
  accent: ["cyan", "violet", "emerald"],
  // `accent` stays ahead of `brand`, which replaces it: the bootstrap script writes in order.
  brand: [...colors, "burgundy", "graphite", "copper", "aurora"],
  companion: colors,
  gradient: ["none", "subtle", "vivid"],
  "icon-color": ["inherit", "primary", "foreground", "muted"],
  mode: ["light", "dark", "system"],
  "portfolio-theme": ["studio", "paper", "graphite", "bloom", "gloom", "ink", "dune", "harbor"],
  theme: [
    "platform",
    "studio",
    "paper",
    "graphite",
    "bloom",
    "gloom",
    "ink",
    "dune",
    "harbor",
    "minimal",
    "business",
    "ecommerce",
    "restaurant",
    "saas",
    "fitness",
    "editorial",
    "winter",
    "royal-indigo",
    "amarena",
    "riviera",
    "canopy",
    "kiln",
  ],
} as const;

const fontOptions = {
  font: ["sans", "serif", "mono", "noto-sans-thai", "sarabun"],
  tracking: ["normal", "tight", "wide"],
  weight: ["light", "normal", "medium", "semibold", "bold"],
} as const;

const sizeOptions = {
  container: ["small", "medium", "large"],
  "font-size": ["xs", "sm", "base", "lg", "xl", "2xl", "3xl", "4xl", "5xl", "6xl"],
  "line-height": ["none", "tight", "snug", "normal", "relaxed", "loose"],
  radius: ["square", "small", "base", "rounded", "pill"],
  scale: ["small", "base", "large", "90", "95", "100", "105", "110", "120"],
  spacing: ["compact", "comfortable", "spacious"],
} as const;

const surfaceOptions = {
  blur: ["none", "soft", "medium", "strong", "extra", "huge", "gigantic"],
  border: ["none", "thin", "base", "thick"],
  opacity: ["none", "soft", "medium", "strong"],
  shadow: ["none", "soft", "medium", "strong"],
  surface: ["filled", "translucent"],
} as const;

const motionOptions = {
  animation: ["none", "smooth", "bouncy"],
  ease: ["standard", "emphasized"],
  perspective: ["flat", "normal", "dramatic"],
  transition: ["none", "base", "smooth", "bouncy"],
} as const;

export const appearanceOptions = {
  ...colorOptions,
  ...fontOptions,
  ...sizeOptions,
  ...surfaceOptions,
  ...motionOptions,
  // One overall effect strength, then the single overrides.
  "effect-intensity": effectIntensities,
  ...effectOptions,
} as const;

export type AppearanceKey = keyof typeof appearanceOptions;
export type AppearanceValue<K extends AppearanceKey> = (typeof appearanceOptions)[K][number];
export type AppearanceValues = { [K in AppearanceKey]?: AppearanceValue<K> };
export type AppearanceMode = AppearanceValue<"mode">;
/** Choices as stored or typed, not checked yet. `cleanThemePreferences` checks them. */
export type SavedAppearance = Partial<Record<AppearanceKey, string>>;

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
