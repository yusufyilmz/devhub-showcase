# UI source map

Start with the [public export map](../../../../packages/ui/package.json). It maps logical imports to implementation folders, including compatibility spellings such as `@shared/ui/seperator`. Preserve existing imports when reorganizing a family.

| Work area | Entry point |
| --- | --- |
| Buttons and generic actions | [Action controls](../../../../packages/ui/src/actions) |
| Theme context and appearance options | [Theme](../../../../packages/ui/src/theme) |
| Foundation CSS, tokens and Tailwind source globs | [Foundation stylesheet](../../../../packages/ui/src/styles/foundation.css) |
| App-level provider components | [Providers](../../../../packages/ui/src/providers/index.ts) |
| Chat presentation and companion controls | [Chat](../../../../packages/ui/src/chat) |
| Portfolio editor and preview surfaces | [Portfolio](../../../../packages/ui/src/portfolio) |
| Studio and PageForge surfaces | [Studio](../../../../packages/ui/src/studio) and [PageForge](../../../../packages/ui/src/pageforge) |
| Portfolio sections and renderer selection | [Sections](../../../../packages/ui/src/sections) |
| Authorable section editor selection | [Editors](../../../../packages/ui/src/editors/editors.tsx) |
| Google import review | [Review component](../../../../packages/ui/src/display/google-import/google-import-review.tsx) |

Look up stylesheet imports in the same manifest. The [app layout](../../../../apps/my-dev-studio/app/layout.tsx) and [Storybook preview](../../../../apps/storybook-app/.storybook/preview.tsx) show which bundles each host loads.
