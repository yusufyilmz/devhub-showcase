---
name: repo-product-direction
description: "Use for a MyDevStudio Notion ticket, V12 screen or user-facing
  page: product model, theme and visual evidence."
---

# MyDevStudio product direction

MyDevStudio is moving from a portfolio builder to a site platform. Every user-facing change must fit that product and match the finish of the deployed site at <https://mydevstudio.vercel.app/>.

For design planning, visual review or Figma changes, use [Design Director](../design-director/SKILL.md) with [DESIGN.md](../../../DESIGN.md). For implementation, choose the [development workflow](../repo-development/SKILL.md#decision-map).

1. Read [the product model](references/product-model.md) to place the work: which surface, which route, which audience.
2. Read [the visual direction](references/visual-direction.md) before writing any markup or CSS. It defines the quality bar and the mistakes to avoid.
3. Read [theming](references/theming.md) to see how tokens, palette tokens, portfolio themes and the appearance customizers fit together.
4. Start with `@shared/ui` and [the shared theme](../../../packages/ui/src/styles/tokens). Check [the component map](references/component-map.md) for the card props, section renderers and controls to reuse.
5. For a Notion task, follow [the ticket workflow](workflows/notion-ticket.md) to go from a Notion ticket to verified, evidenced work.

Hard rules:

- **The active theme always wins.** Use semantic tokens and the theme functions in `@shared/config`. Never add hex colors to components or new stylesheets.
- **Reuse whole compositions, not just primitives.** A `Card` or `Button` alone does not preserve the design. Start from the closest existing styled composition (feature cards, `PortfolioPreview`, `LiveSectionPreview`, `ExampleThumbnail`, Studio shell) and extend it.
- **V12 mockups are ideas, not specs.** They supply content, flow and section order. Approved Figma masters govern visuals. Use [DESIGN.md](../../../DESIGN.md) and the [current Storybook](http://localhost:6006/) for implementation checks. Compare the live consumer separately.
- **No claim without evidence.** Compare screenshots with the live site in light, dark and one alternate theme before calling UI work done.
