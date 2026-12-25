const preferenceNames: Record<string, string> = {
  brand: "Brand palette",
  companion: "Companion",
  ease: "Easing",
  font: "Font",
  mono: "Monospace",
  "noto-sans-thai": "Noto Sans Thai",
  "portfolio-theme": "Portfolio preset",
  radius: "Corners",
  "royal-indigo": "Royal Indigo",
  saas: "SaaS",
  sans: "Geist Sans",
  serif: "Editorial Serif",
  theme: "Interface theme",
};
/** The English name of a setting or option id. */
export const appearanceLabel = (value: string) =>
  preferenceNames[value] ?? (value.charAt(0).toUpperCase() + value.slice(1)).replaceAll("-", " ");
