# MyDevStudio Storybook

Run from the repository root:

```sh
pnpm --filter storybook-app storybook
```

Open [Welcome](http://localhost:6006/?path=/story/introduction--welcome) for the design system entry points. [Foundations](http://localhost:6006/?path=/story/foundations--overview) displays the shared tokens. Use the toolbar to select brand, light/dark mode, density, radius, viewport and motion. Stories with fixed inline scopes can compare palettes on the same canvas. Storybook does not write portfolio preferences.

```sh
pnpm --filter storybook-app build-storybook
pnpm test:storybook apps/storybook-app/src/guide/ packages/ui-v2/src/typography/section-heading/SectionHeading.stories.tsx
```

Run browser tests after installing Chromium with `pnpm exec playwright install chromium`. The [UI v2 QA guide](../../docs/designs/ui-v2-storybook-qa.md) covers category checks, visual baselines, and Code Connect.

The story host loads the v1 foundation and the v2 motion presets. The shared foundation supplies Tailwind and the theme tokens. Keep stories next to the components they document. The `dev` and `build` scripts still target the separate Vite shell.
