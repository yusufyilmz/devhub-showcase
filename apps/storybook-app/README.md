# MyDevStudio Storybook

| From the repository root | Library |
| --- | --- |
| `pnpm storybook` | [Combined library](http://localhost:6006/?path=/story/storybook-welcome--welcome) with the legacy foundation and shared theme |
| `pnpm storybook:old` | [Legacy UI](http://localhost:6007/?path=/story/ui-old-actions-button--default) with existing Studio views and legacy providers |

Open [PageForge → Start here](http://127.0.0.1:6006/?path=/story/pageforge-start-here--start-here) for the current editing flow. **Live builders** uses the Studio components with sample data. **Trials** keeps earlier experiments and their saved local drafts.

Run both in separate terminals to compare components. [Foundations](http://localhost:6006/?path=/story/storybook-foundations--overview) displays the shared tokens. Use the toolbar to select brand, light/dark mode, density, radius, viewport and motion. Stories with fixed inline scopes can compare palettes on the same canvas. Storybook does not write portfolio preferences.

```sh
STORYBOOK_SCOPE=combined pnpm --filter storybook-app build-storybook
STORYBOOK_SCOPE=combined pnpm test:storybook \
  apps/storybook-app/src/stories/welcome.stories.tsx \
  apps/storybook-app/src/stories/foundations.stories.tsx \
  apps/storybook-app/src/stories/migration-qa.stories.tsx \
  packages/ui/src/sections/section-heading/SectionHeading.stories.tsx
```

Run browser tests after installing Chromium with `pnpm exec playwright install chromium`. The [UI QA guide](../../docs/designs/ui-storybook-qa.md) covers category checks, visual baselines, and Code Connect.

`STORYBOOK_SCOPE=current` and `STORYBOOK_SCOPE=ui` load `@shared/theme/foundation.css`, including for Chromatic snapshots. The Storybook CLI defaults to current UI when no scope is set. Both `old` and `combined` load `@shared/ui_old/foundation.css`. Use `combined` for the deployment build and mixed migration tests. Use a scoped build for visual comparisons.

Keep stories next to the components they document. The `dev` and `build` scripts still target the separate Vite shell.
