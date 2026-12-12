---
name: developing-storybook-app
description: "Use when changing Storybook discovery, preview decorators, Next.js
  stand-ins, or verifying a shared component or Studio view story in
  apps/storybook-app."
---

# Develop and verify Studio stories

Colocate `*.stories.tsx` with the component. Use `pnpm storybook` on port 6006 for [current UI](../../../apps/storybook-app/.storybook/main.ts) with the shared theme. Use `pnpm storybook:old` on 6007 for legacy components and Studio views. The [story scopes](../../../apps/storybook-app/.storybook/story-scope.ts) keep the combined build and migration tests separate from local discovery.

Use the toolbar to check brand, color mode, radius, spacing and motion. The [preview](../../../apps/storybook-app/.storybook/preview.tsx) uses a [shared frame decorator](../../../apps/storybook-app/.storybook/decorators/with-story-frame.tsx). Only `old` and `combined` scopes load [legacy providers](../../../apps/storybook-app/.storybook/legacy/providers.tsx). Set `parameters.pageCanvas` for a full-bleed page. Use fictional data and stub callbacks. Studio views can use `@/views` and `@/services` aliases.

Check the relevant viewports and interactions. Run `pnpm storybook:build` for static compilation and `pnpm test:storybook` when browser story tests are needed. See the [host map](references/map.md) for aliases and build entry points.
