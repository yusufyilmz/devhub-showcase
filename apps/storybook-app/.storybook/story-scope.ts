const current = "../../../public-packages/ui/src/**/*.stories.@(js|jsx|mjs|ts|tsx)";
const mockups = "../src/stories/pageforge-mockups/*.stories.tsx";
const assistant = "../../../packages/assistant/src/**/ui/**/*.stories.@(js|jsx|mjs|ts|tsx)";
const pageforge = "../../../packages/pageforge/src/editor/**/*.stories.@(js|jsx|mjs|ts|tsx)";
const renderer = "../../../packages/pageforge/src/renderer/**/*.stories.@(js|jsx|mjs|ts|tsx)";
const studio = "../../../apps/devstudio/src/**/*.stories.@(js|jsx|mjs|ts|tsx)";

export function storyGlobs(scope?: string) {
  switch (scope) {
    case "ui":
      return [current];
    case "combined":
      return [
        "../src/stories/*.stories.@(js|jsx|mjs|ts|tsx)",
        mockups,
        current,
        "../../../packages/*/src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
        studio,
        "../../../apps/devportfolio/src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
      ];
    default:
      return [
        current,
        assistant,
        pageforge,
        renderer,
        "../../../packages/trello/src/**/*.stories.tsx",
        "../src/stories/@(welcome|foundations|effects|pageforge-guide|migration-qa|section-library|themes).stories.tsx",
        "../../../apps/devstudio/src/components/@(page-shell|site-header)/*.stories.tsx",
        "../../../apps/devstudio/src/features/pageforge/**/*.stories.tsx",
        "../../../apps/devstudio/src/features/@(billing|calendar|fitness)/**/*.stories.tsx",
        "../../../apps/devstudio/src/features/platform/home/**/*.stories.tsx",
        mockups,
      ];
  }
}
