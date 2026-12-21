const current = "../../../public-packages/ui/src/**/*.stories.@(js|jsx|mjs|ts|tsx)";
const mockups = "../src/stories/pageforge-mockups/*.stories.tsx";
const assistant = "../../../packages/assistant/src/**/ui/**/*.stories.@(js|jsx|mjs|ts|tsx)";
const pageforge = "../../../packages/pageforge/src/editor/**/*.stories.@(js|jsx|mjs|ts|tsx)";
const studio = "../../../apps/mydevstudio/src/**/*.stories.@(js|jsx|mjs|ts|tsx)";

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
        "../../../apps/mydevportfolio/src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
      ];
    default:
      return [
        current,
        assistant,
        pageforge,
        "../../../packages/trello/src/**/*.stories.tsx",
        "../src/stories/@(welcome|foundations|effects|pageforge-guide|migration-qa|section-library|themes).stories.tsx",
        "../../../apps/mydevstudio/src/components/page-shell/*.stories.tsx",
        "../../../apps/mydevstudio/src/features/pageforge/**/*.stories.tsx",
        "../../../apps/mydevstudio/src/features/@(billing|calendar|fitness)/**/*.stories.tsx",
        "../../../apps/mydevstudio/src/features/platform/home/**/*.stories.tsx",
        mockups,
      ];
  }
}
