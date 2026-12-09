export const paletteIds = [
  "indigo",
  "emerald",
  "burgundy",
  "graphite",
  "copper",
  "aurora",
  "studio",
  "cyan",
] as const;

export const radiusIds = ["sharp", "classic", "soft"] as const;

export type UiPaletteId = (typeof paletteIds)[number];

export type UiRadiusId = (typeof radiusIds)[number];

export type UiThemeMode = "dark" | "light" | "system";

/** Mirrors the theme customizer: mode, palette/radius/mouse glow, and token preferences. */
export type UiThemeSettings = {
  activeMode?: UiThemeMode | null;
  appearance?: {
    mouseCircle?: boolean;
    palette?: UiPaletteId;
    radius?: UiRadiusId;
  };
  preferences?: Record<string, string>;
};
