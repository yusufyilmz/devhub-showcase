const current = "../../../packages/ui/src/**/*.stories.@(js|jsx|mjs|ts|tsx)";
const legacy = "../../../packages/ui_old/src/**/*.stories.@(js|jsx|mjs|ts|tsx)";
const mockups = "../src/stories/pageforge-mockups/*.stories.tsx";
const pageforge = "../../../packages/pageforge/src/editor/**/*.stories.@(js|jsx|mjs|ts|tsx)";
const studio = "../../../apps/my-dev-studio/src/**/*.stories.@(js|jsx|mjs|ts|tsx)";

export function usesLegacyUI(scope?: string) {
  return scope === "old" || scope === "combined";
}

export function previewStylesheet(scope?: string) {
  return usesLegacyUI(scope) ? "./legacy/preview.css" : "./preview.css";
}

export function storyGlobs(scope?: string) {
  switch (scope) {
    case "old":
      return [legacy, pageforge, "../src/stories/**/*.stories.tsx", studio];
    case "ui":
      return [current];
    case "combined":
      return [
        "../src/stories/*.stories.@(js|jsx|mjs|ts|tsx)",
        mockups,
        "../../../packages/**/src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
        studio,
      ];
    default:
      return [
        current,
        pageforge,
        "../src/stories/@(welcome|foundations|effects|pageforge-guide).stories.tsx",
        "../../../apps/my-dev-studio/src/features/pageforge/**/*.stories.tsx",
        "../../../apps/my-dev-studio/src/features/portfolios/public/**/*.stories.tsx",
        mockups,
      ];
  }
}
