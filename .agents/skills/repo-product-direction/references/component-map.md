# Component reuse

Check the [component index](../../using-mystudio-ui/references/CATALOG.md#component-index), then confirm the [public export](../../../../public-packages/ui/package.json) and its props. For example, run `pnpm --silent lookup Card --package @mystudio/ui`. Reuse the closest composition before creating another component.

| Need | Current API |
| --- | --- |
| Panel or card | `Card` from `@mystudio/ui/card`. Choose `type`, `layout` and `interaction` independently. See the [card guide](../../../../DESIGN.md#card). |
| Reveal or popover | `@mystudio/ui/reveal-card` for a reveal, `@mystudio/ui/hover-card` for a popover. |
| Action or icon | `@mystudio/ui/button`. Use `presentation="icon"` with an accessible label or `presentation="expressive"` for expressive actions. |
| Page structure | `@mystudio/ui/header`, `@mystudio/ui/footer`, `@mystudio/ui/section` and [section primitives](../../../../public-packages/ui/src/sections). |
| Collections and navigation | `@mystudio/ui/collection-grid`, `@mystudio/ui/masonry`, `@mystudio/ui/accordion`, `@mystudio/ui/tabs` and `@mystudio/ui/sidebar`. |
| Appearance | [Theming](theming.md) covers scopes, tokens and editor controls. |

For a shipped screen, trace its route and actual imports. Keep existing consumers compatible. Use the [section workflow](../../repo-sections/SKILL.md) for authoring and persistence. Add stories, tests and a catalog update for a new public component.
