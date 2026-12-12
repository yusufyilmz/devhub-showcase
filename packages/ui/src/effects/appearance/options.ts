import type { AppearanceKey } from "@shared/config/theme";

export type AppearancePreference = Exclude<AppearanceKey, "accent" | "theme">;

export const appearanceSections = [
  {
    keys: ["portfolio-theme", "brand", "companion", "gradient"] as const,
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
    keys: ["border", "shadow", "blur", "opacity"] as const,
    label: "Surface",
  },
  {
    keys: ["animation", "transition", "perspective"] as const,
    label: "Motion",
  },
  { keys: ["effect-intensity"], label: "Effects" },
] as const satisfies readonly {
  label: string;
  keys: readonly AppearancePreference[];
}[];

export type AppearanceSection = (typeof appearanceSections)[number]["label"];
export type AppearanceTile = (typeof appearanceSections)[number]["keys"][number];
