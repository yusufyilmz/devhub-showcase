# Component reuse

Check the [component index](../../../../public-packages/ui/CATALOG.md#component-index), then confirm the [public export](../../../../public-packages/ui/package.json) and its props. For example, run `pnpm --silent lookup Card --package @mydevstudio/ui`. Reuse the closest composition before creating another component.

| Need | Current API |
| --- | --- |
| Panel or card | `Card` from `@mydevstudio/ui/card`. Choose `type`, `layout` and `interaction` independently. See the [card guide](../../../../DESIGN.md#card). |
| Reveal or popover | `@mydevstudio/ui/reveal-card` for a reveal, `@mydevstudio/ui/hover-card` for a popover. |
| Action or icon | `@mydevstudio/ui/button`. Use `presentation="icon"` with an accessible label or `presentation="expressive"` for expressive actions. |
| Page structure | `@mydevstudio/ui/header`, `@mydevstudio/ui/footer`, `@mydevstudio/ui/section` and [section primitives](../../../../public-packages/ui/src/sections). |
| Collections and navigation | `@mydevstudio/ui/collection-grid`, `@mydevstudio/ui/masonry`, `@mydevstudio/ui/accordion`, `@mydevstudio/ui/tabs` and `@mydevstudio/ui/sidebar`. |
| Appearance | [Theming](theming.md) covers scopes, tokens and editor controls. |

For a shipped screen, trace its route and actual imports. Keep existing consumers compatible. Use the [section workflow](../../repo-sections/SKILL.md) for authoring and persistence. Add stories, tests and a catalog update for a new public component.
