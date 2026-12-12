# UI source map

Start with the [public export map](../../../../packages/ui/package.json). New work uses `@shared/ui`. Consult the [legacy exports](../../../../packages/ui_old/package.json) for remaining v1 consumers.

| Work area | Entry point |
| --- | --- |
| Buttons and generic actions | [Action controls](../../../../packages/ui/src/actions) |
| Theme context and appearance options | [Theme](../../../../packages/ui/src/theme) |
| Foundation CSS, tokens and Tailwind source globs | [Foundation stylesheet](../../../../packages/ui/src/styles/foundation.css) |
| App-level provider components | [Providers](../../../../packages/ui_old/src/providers/index.ts) |
| Chat presentation and companion controls | [Chat](../../../../packages/ui/src/chat) |
| Portfolio editor and preview surfaces | [Portfolio](../../../../packages/ui_old/src/portfolio) |
| Studio and PageForge surfaces | [Studio](../../../../packages/ui_old/src/studio) and [PageForge](../../../../packages/ui_old/src/pageforge) |
| Section primitives and legacy renderers | [Primitives](../../../../packages/ui/src/sections) and [renderers](../../../../packages/ui_old/src/sections) |
| Authorable section editor selection | [Editors](../../../../packages/ui_old/src/editors/editors.tsx) |
| Google import review | [Review component](../../../../packages/ui_old/src/display/google-import/google-import-review.tsx) |

Look up stylesheet imports in the same manifest. The [app layout](../../../../apps/my-dev-studio/app/layout.tsx) and [Storybook preview](../../../../apps/storybook-app/.storybook/preview.tsx) show which bundles each host loads.
