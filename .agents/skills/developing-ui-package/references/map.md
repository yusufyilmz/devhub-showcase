# Shared UI source map

Start with the [component index](../../../../packages/ui/CATALOG.md#component-index) and check the [public export](../../../../packages/ui/package.json). Folder names and import paths can differ.

| Work | Source |
| --- | --- |
| Controls and surfaces | [Actions](../../../../packages/ui/src/actions), [forms](../../../../packages/ui/src/forms), [cards](../../../../packages/ui/src/cards) and [overlays](../../../../packages/ui/src/overlays) |
| Theme and effects | [Shared tokens](../../../../packages/theme/src/tokens), [UI entry](../../../../packages/ui/src/styles/foundation.css), [ThemeScope](../../../../packages/ui/src/theme/theme-scope) and [appearance controls](../../../../packages/ui/src/editors/appearance) |
| Collections and media | [Collections](../../../../packages/ui/src/collections) and [displays](../../../../packages/ui/src/displays) |
| Product UI | [Chat](../../../../packages/ui/src/chat), [planning](../../../../packages/ui/src/planning), [socials](../../../../packages/ui/src/socials) and [editors](../../../../packages/ui/src/editors) |
| Sections | [Primitives](../../../../packages/ui/src/sections) and [saved document workflow](../../mydevstudio-sections/SKILL.md) |
| Context and stores | [Runtime](../../../../packages/runtime/src) |

Use the [current Storybook preview](../../../../apps/storybook-app/.storybook/preview.tsx). For a legacy screen, trace the actual app import first. Keep its saved data, providers and callbacks intact.
