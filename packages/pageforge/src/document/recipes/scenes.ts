// Closed list of scenes that a recipe may name. Each scene maps to one existing PageForge
// section kind and variant. Galleries and photo sections are absent: photos come from the owner.
export const recipeScenes = {
  action: { kind: "cta", label: "Button that links to a page", variant: "button" },
  faq: { kind: "list", label: "Questions and answers", variant: "faq" },
  features: { kind: "list", label: "Feature list", variant: "features" },
  "intro-centered": { kind: "hero", label: "Centred introduction", variant: "centered" },
  "intro-stacked": { kind: "hero", label: "Left-aligned introduction", variant: "stacked" },
  pricing: { kind: "list", label: "Price table", variant: "pricing" },
  prose: { kind: "text", label: "Written text", variant: "prose" },
  stats: { kind: "list", label: "Key numbers", variant: "stats" },
  steps: { kind: "list", label: "Ordered steps", variant: "steps" },
  testimonials: { kind: "list", label: "Quotes from people", variant: "testimonials" },
} as const;

export const recipeSceneKeys = Object.keys(recipeScenes) as [
  keyof typeof recipeScenes,
  ...(keyof typeof recipeScenes)[],
];
export type RecipeSceneKey = (typeof recipeSceneKeys)[number];
export type RecipeScene = (typeof recipeScenes)[RecipeSceneKey];
