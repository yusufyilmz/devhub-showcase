# MyDevStudio Storybook

| From the repository root | Library |
| --- | --- |
| `pnpm storybook` | [Combined library](http://localhost:6006/?path=/story/storybook-welcome--welcome) with the shared theme and Studio views |

Open [PageForge → Start here](http://127.0.0.1:6006/?path=/story/pageforge-start-here--start-here) for the current editing flow. **Live builders** uses the Studio components with sample data. **Trials** keeps earlier experiments and their saved local drafts.

[Foundations](http://localhost:6006/?path=/story/storybook-foundations--overview) displays the shared tokens. Use the toolbar to select brand, light/dark mode, density, radius, viewport and motion. Stories with fixed inline scopes can compare palettes on the same canvas. Storybook does not write portfolio preferences.

```sh
STORYBOOK_SCOPE=combined pnpm --filter storybook-app build-storybook
STORYBOOK_SCOPE=combined pnpm test:storybook \
  apps/storybook-app/src/stories/welcome.stories.tsx \
  apps/storybook-app/src/stories/foundations.stories.tsx \
  apps/storybook-app/src/stories/migration-qa.stories.tsx \
  public-packages/ui/src/sections/core/section-heading/SectionHeading.stories.tsx
```

Run browser tests after installing Chromium with `pnpm exec playwright install chromium`. The [UI QA guide](../../public-packages/ui/docs/storybook.md) covers category checks, visual baselines, and Code Connect.

All scopes use `@mydevstudio/ui/foundation.css`. The CLI defaults to `current` for focused previews. Use `combined` for deployment, Studio views and browser tests, and `ui` for Chromatic snapshots.

Keep stories next to the components they document. The `dev` and `build` scripts still target the separate Vite shell.
