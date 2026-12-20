# Shared UI source map

Start with the [component index](../../../../shared/ui/CATALOG.md#component-index) and check the [public export](../../../../shared/ui/package.json). Folder names and import paths can differ.

| Work | Source |
| --- | --- |
| Controls and surfaces | [Actions](../../../../shared/ui/src/actions), [forms](../../../../shared/ui/src/forms), [cards](../../../../shared/ui/src/cards) and [overlays](../../../../shared/ui/src/overlays) |
| Theme and effects | [Shared tokens](../../../../shared/ui/src/styles/tokens), [UI entry](../../../../shared/ui/src/styles/foundation.css), [ThemeScope](../../../../shared/ui/src/theme/theme-scope) and [appearance controls](../../../../shared/ui/src/theme/appearance) |
| Collections and media | [Collections](../../../../shared/ui/src/collections) and [displays](../../../../shared/ui/src/displays) |
| Product UI | [Chat](../../../../shared/ui/src/chat), [planning](../../../../shared/ui/src/planning), [socials](../../../../shared/ui/src/socials) and [editors](../../../../shared/ui/src/editors) |
| Sections | [Primitives](../../../../shared/ui/src/sections) and [saved document workflow](../../repo-sections/SKILL.md) |
| Context and stores | [Runtime](../../../../packages/runtime/src) |

Use the [current Storybook preview](../../../../apps/storybook-app/.storybook/preview.tsx). For a legacy screen, trace the actual app import first. Keep its saved data, providers and callbacks intact.
