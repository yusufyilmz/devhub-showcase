# Tailwind CSS 4

The workspace uses Tailwind CSS 4.3.5. `tailwindcss`, `@tailwindcss/postcss` and `@tailwindcss/vite` are pinned in `pnpm-workspace.yaml`. Package manifests use catalog references.

## Build setup

MyDevStudio configure `@tailwindcss/postcss` in their app-local PostCSS files. Storybook uses `@tailwindcss/vite` in `apps/storybook-app/vite.config.ts`.

## Stylesheets

- `@shared/theme/foundation.css` loads Tailwind, tokens, shared surfaces and utilities. The theme package also exports `document.css` and `browser-base.css` for hosts that opt into those document rules.
- `@shared/ui/foundation.css` loads the same theme foundation and registers the shared UI source. Current Storybook imports the theme foundation directly and registers its component, fixture and view sources in its preview stylesheet.
- MyDevStudio imports [globals.css](../../apps/my-dev-studio/src/app/globals.css) once for the UI foundation, document defaults and `@shared/pageforge/portfolio/styles.css`. This includes an `@source` for `apps/my-dev-studio/src`. Use `@source` to scan code for utility classes and stylesheet imports to load custom CSS.
- Components import their own CSS, including Appearance Options, Palette Picker, Background, Drawer and Sheet. Shared theme tokens and utilities are available to those styles through the host's foundation.
- The [shared UI test](../../packages/ui/src/styles/component-styles.test.ts) and [MyDevStudio view test](../../apps/my-dev-studio/tests/component-styles.test.ts) bundle components in isolation and report static custom class names whose stylesheet is missing. Studio also counts CSS loaded by its root layout.

Tailwind 4 targets Safari 16.4+, Chrome 111+ and Firefox 128+. Repository browser tests run desktop Chromium and an emulated mobile Chromium viewport, so they do not certify Safari or Firefox.

References: <https://tailwindcss.com/docs/upgrade-guide> and <https://tailwindcss.com/docs/detecting-classes-in-source-files>.
