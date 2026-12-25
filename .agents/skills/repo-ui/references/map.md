# Shared UI source map

Start with the [component index](../../using-mystudio-ui/references/CATALOG.md#component-index) and check the [public export](../../../../public-packages/ui/package.json). Folder names and import paths can differ.

| Work | Source |
| --- | --- |
| Controls and surfaces | [Actions](../../../../public-packages/ui/src/actions), [forms](../../../../public-packages/ui/src/forms), [cards](../../../../public-packages/ui/src/cards) and [overlays](../../../../public-packages/ui/src/overlays) |
| Theme and effects | [Shared tokens](../../../../public-packages/ui/src/styles/tokens), [UI entry](../../../../public-packages/ui/src/styles/foundation.css), [ThemeScopeProvider](../../../../public-packages/ui/src/theme/providers/theme-scope) and [appearance controls](../../../../public-packages/ui/src/theme/appearance) |
| Collections and media | [Collections](../../../../public-packages/ui/src/collections) and [displays](../../../../public-packages/ui/src/displays) |
| Product UI | [Chat](../../../../public-packages/ui/src/chat), [planning](../../../../public-packages/ui/src/planning), [socials](../../../../public-packages/ui/src/socials) and [editors](../../../../public-packages/ui/src/editors) |
| Sections | [Primitives](../../../../public-packages/ui/src/sections) and [saved document workflow](../../repo-sections/SKILL.md) |
| Context and stores | The owning feature; [state owners](../../repo-development/workflows/runtime.md) lists them |

Use the [current Storybook preview](../../../../apps/storybook-app/.storybook/preview.tsx). For a legacy screen, trace the actual app import first. Keep its saved data, providers and callbacks intact.
