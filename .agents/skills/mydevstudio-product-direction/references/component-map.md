# Component reuse

Check the [component index](../../../../packages/ui/CATALOG.md#component-index), then confirm the [public export](../../../../packages/ui/package.json) and its props. For example, run `pnpm --silent lookup symbol Card --package @shared/ui`. Reuse the closest composition before creating another component.

| Need | Current API |
| --- | --- |
| Panel or card | `Card` from `@shared/ui/card`. Choose `type`, `layout` and `interaction` independently. See the [card guide](../../../../DESIGN.md#card). |
| Reveal or popover | `@shared/ui/reveal-card` for a reveal, `@shared/ui/hover-card` for a popover. |
| Action or icon | `@shared/ui/button`. Use `presentation="icon"` with an accessible label or `presentation="expressive"` for expressive actions. |
| Page structure | `@shared/ui/header`, `@shared/ui/footer`, `@shared/ui/section` and [section primitives](../../../../packages/ui/src/sections). |
| Collections and navigation | `@shared/ui/collection-grid`, `@shared/ui/masonry`, `@shared/ui/accordion`, `@shared/ui/tabs` and `@shared/ui/sidebar`. |
| Appearance | [Theming](theming.md) covers scopes, tokens and editor controls. |

For a shipped screen, trace its route and actual imports. Keep existing consumers compatible. Use the [section workflow](../../mydevstudio-sections/SKILL.md) for authoring and persistence. Add stories, tests and a catalog update for a new public component.
