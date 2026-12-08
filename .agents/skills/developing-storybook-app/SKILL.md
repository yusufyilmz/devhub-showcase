---
name: developing-storybook-app
description: "Use when changing Storybook discovery, preview decorators, Next.js
  stand-ins, or verifying a shared component or Studio view story in
  apps/storybook-app."
---

# Develop and verify Studio stories

Colocate `*.stories.tsx` with the component. The [host configuration](../../../apps/storybook-app/.storybook/main.ts) discovers its own `src`, every `packages/*/src` tree and `apps/my-dev-studio/views`. A Studio view can use its existing `@/views` and `@/services` aliases. Supply fictional data and stub callbacks where the app normally binds identity, navigation or requests.

The [preview](../../../apps/storybook-app/.storybook/preview.tsx) loads foundation and homepage CSS, wraps stories with `ThemePreview`, and supplies the theme toggle through `ThemeContext`. Use the toolbar to check brand, color mode, radius and spacing. Set `parameters.pageCanvas` for a full-bleed page. The preview config records accessibility results in `todo` mode.

Run `pnpm storybook` to open the story on port 6006. Exercise its interactions and check the relevant viewport and themes. Run `pnpm storybook:build` for static compilation and `pnpm test:storybook` when browser story tests are needed. See the [host map](references/map.md) for aliases and build entry points.
