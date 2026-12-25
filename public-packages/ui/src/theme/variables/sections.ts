import type { AppearancePreference } from "./update";

/** Which settings the panel shows under each heading. */
export const appearanceSections = [
  {
    keys: ["theme", "brand", "icon-color", "companion", "gradient", "portfolio-theme"] as const,
    label: "Color",
  },
  {
    keys: ["font", "weight", "tracking"] as const,
    label: "Font",
  },
  {
    keys: ["font-size", "line-height", "scale", "spacing", "radius", "container"] as const,
    label: "Size",
  },
  {
    keys: ["surface", "border", "shadow", "blur", "opacity"] as const,
    label: "Surface",
  },
  {
    keys: ["animation", "transition", "ease", "perspective"] as const,
    label: "Motion",
  },
  { keys: ["effect-intensity"], label: "Effects" },
] as const satisfies readonly {
  label: string;
  keys: readonly AppearancePreference[];
}[];

export type AppearanceSection = (typeof appearanceSections)[number]["label"];
export type AppearanceTile = (typeof appearanceSections)[number]["keys"][number];
