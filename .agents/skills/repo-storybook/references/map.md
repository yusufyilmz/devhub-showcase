# Storybook host map

## Missing story or provider

Check the file against the [story globs](../../../../apps/storybook-app/.storybook/story-scope.ts) before changing discovery. Restart the preview after a scope or config change. Run commands from the repository root.

| Scope | What it loads |
| --- | --- |
| `combined` | `pnpm storybook` selects this scope. It includes Studio views, package stories and the [theme and notification providers](../../../../apps/storybook-app/.storybook/providers.tsx). |
| `current` or unset | Direct Storybook commands discover UI and selected package, host and Studio stories. Even a listed Studio story can lack the combined providers. |
| `ui` | Only `public-packages/ui/src` stories. The [Chromatic transform](../../../../apps/storybook-app/.storybook/tooling/chromatic-default-stories.ts) keeps `Default` for snapshots, falling back to the first `export const` in each story file. |

For PageForge, open [Start here](../../../../apps/storybook-app/README.md) and use **Live builders** for current behavior. **Trials** contains mockups with separate local drafts.

## Preview problems

- **Unexpected padding.** The [frame decorator](../../../../apps/storybook-app/.storybook/decorators/with-story-frame.tsx) reads story parameters. Use `parameters: { pageCanvas: true }` for full-bleed pages, `layout: "fullscreen"` for viewport examples and `sectionCanvas: "full-bleed"` or `"padded"` for sections.
- **Wrong theme or missing styles.** Trace [preview.tsx](../../../../apps/storybook-app/.storybook/preview.tsx) to [toolbar settings](../../../../apps/storybook-app/.storybook/settings.ts), [theme attributes](../../../../apps/storybook-app/.storybook/decorators/theme-preview.tsx) and [CSS sources](../../../../apps/storybook-app/.storybook/preview.css). Check brand, mode, spacing, radius and reduced motion before adding overrides.
- **Missing imports or images.** Check [workspace aliases](../../../../apps/storybook-app/.storybook/tooling/monorepo-aliases.ts) and [main.ts](../../../../apps/storybook-app/.storybook/main.ts) for Studio aliases (`@/features`, `@/components`, `@/lib`), static assets and Next.js stand-ins. The [image stand-in](../../../../apps/storybook-app/.storybook/next/next-image.tsx) renders an `img`. Give `fill` images `absolute inset-0 size-full` inside a sized, positioned parent.

## Verify catalog links

Use the default index for the [UI catalog and register](../../../../public-packages/ui/docs/storybook.md#register-and-id-verification). Check that the target story appears under its owning file even when the overall check passes.

```sh
index="$(mktemp -d)/index.json"
STORYBOOK_SCOPE=current pnpm --filter storybook-app exec storybook index -o "$index"
node apps/storybook-app/scripts/check-catalogue.ts "$index"
```

For a manual preview URL, repeat the index command with `STORYBOOK_SCOPE=combined`. Match `importPath` and `exportName` before copying the ID. Automatic titles can produce different IDs across scopes.

## Test and build

- **Host changes.** Run `pnpm --filter storybook-app typecheck` and the relevant host tests, for example `pnpm exec vitest run --project storybook-app apps/storybook-app/.storybook/story-scope.test.ts`. Typecheck changed components in their own workspace too.
- **Browser tests.** If Chromium is missing, run `pnpm exec playwright install chromium`. If no tests run, check the scope and file filter. Report interactions as unverified until they run.
- **Static build.** Use `pnpm storybook:build` for the default build or `STORYBOOK_SCOPE=combined pnpm --filter storybook-app build-storybook` for the combined library. The [host scripts](../../../../apps/storybook-app/package.json) use `build` and `dev` for the separate Vite app.
