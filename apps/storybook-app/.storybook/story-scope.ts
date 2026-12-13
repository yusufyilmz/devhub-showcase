const current = "../../../packages/ui/src/**/*.stories.@(js|jsx|mjs|ts|tsx)";
const legacy = "../../../packages/ui_old/src/**/*.stories.@(js|jsx|mjs|ts|tsx)";
const views = "../../../apps/my-dev-studio/views/**/*.stories.@(js|jsx|mjs|ts|tsx)";

export function usesLegacyUI(scope?: string) {
  return scope === "old" || scope === "combined";
}

export function previewStylesheet(scope?: string) {
  return usesLegacyUI(scope) ? "./legacy/preview.css" : "./preview.css";
}

export function storyGlobs(scope?: string) {
  switch (scope) {
    case "old":
      return [legacy, "../src/stories/**/*.stories.tsx", views];
    case "ui":
      return [current];
    case "combined":
      return [
        "../src/stories/*.stories.@(js|jsx|mjs|ts|tsx)",
        "../../../packages/**/src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
        views,
      ];
    default:
      return [
        current,
        "../src/stories/@(welcome|foundations|services-composition|effects).stories.tsx",
      ];
  }
}
