# Tailwind CSS 4

The workspace uses Tailwind CSS 4.3.5. `tailwindcss`, `@tailwindcss/postcss` and `@tailwindcss/vite` are pinned in `pnpm-workspace.yaml`. Package manifests use catalog references.

## Build setup

The Next.js apps use the PostCSS plugin. `my-dev-studio` loads the configuration exported as `@shared/ui_old/postcss.config`; `mezatonline` declares its own. Storybook is Vite, so `apps/storybook-app` uses `@tailwindcss/vite` in `vite.config.ts`. A new Vite app should do the same and not also load the PostCSS plugin.

## Stylesheets

- Tokens live in `packages/theme/src` and are exported by `@shared/theme` (`tokens.css`, `foundation.css`).
- `@shared/ui/foundation.css` (also `styles.css`) imports the shared foundation styles.
- `@shared/ui_old/globals.css` (also `app.css`) is the app entry. Its `@source` directives in `packages/ui_old/src/styles/app.css` list the apps and packages scanned for classes. Add a new app or package there.

Tailwind 4 targets Safari 16.4+, Chrome 111+ and Firefox 128+. Repository browser tests run desktop Chromium and an emulated mobile Chromium viewport, so they do not certify Safari or Firefox.

References: <https://tailwindcss.com/docs/upgrade-guide> and <https://tailwindcss.com/docs/detecting-classes-in-source-files>.
