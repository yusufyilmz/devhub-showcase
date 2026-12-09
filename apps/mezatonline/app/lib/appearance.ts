export const palettes = [
  { id: "indigo", label: "Royal Indigo + Gold" },
  { id: "emerald", label: "Emerald + Champagne Gold" },
  { id: "burgundy", label: "Burgundy" },
  { id: "graphite", label: "Graphite" },
  { id: "copper", label: "Copper" },
  { id: "aurora", label: "Aurora" },
  { id: "studio", label: "Studio" },
  { id: "cyan", label: "Cyan" },
] as const;

export const radii = [
  { id: "sharp", label: "Sharp" },
  { id: "classic", label: "Classic" },
  { id: "soft", label: "Soft" },
] as const;

export type Appearance = {
  palette: (typeof palettes)[number]["id"];
  radius: (typeof radii)[number]["id"];
  mouseCircle?: boolean;
};

export const defaultAppearance: Appearance = {
  mouseCircle: false,
  palette: "indigo",
  radius: "classic",
};
export const appearanceKey = "mezatonline-appearance";
