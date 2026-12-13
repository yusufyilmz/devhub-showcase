# Storybook host map

| Change | Source |
| --- | --- |
| Story globs, shared aliases, Next.js stand-ins, static examples | [main.ts](../../../../apps/storybook-app/.storybook/main.ts) |
| Workspace aliases | [monorepo-aliases.ts](../../../../apps/storybook-app/.storybook/tooling/monorepo-aliases.ts) |
| Toolbar globals, theme context, accessibility and styles | [preview.tsx](../../../../apps/storybook-app/.storybook/preview.tsx) |
| Canvas appearance and full-bleed rendering | [theme-preview.tsx](../../../../apps/storybook-app/.storybook/decorators/theme-preview.tsx) |
| Host scripts | [package.json](../../../../apps/storybook-app/package.json) |

`pnpm --filter storybook-app typecheck` checks the host. Typecheck a changed component in its owning workspace as well. Use `build-storybook` for the static catalog. The host's separate `build` script builds its Vite app.
