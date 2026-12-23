---
name: repo-ui
description: Use when building or reviewing MyStudio layouts or @mystudio/ui controls, themes, CSS, providers, sections and editors in the browser or Storybook.
---

# MyStudio UI

Find the closest composition with `pnpm --silent lookup Button --package @mystudio/ui --limit 1 --max-tokens 1000`. Replace `Button` with the target export. Confirm props and imports in the [manifest](../../../public-packages/ui/package.json) and source. Check the [source map](references/map.md) if ownership is unclear.

## Build or change UI

Before visual edits, check the [approved design and affected states](../../../DESIGN.md#ui-review) and complete the [Storybook prerequisites](../../../AGENTS.md#storybook). For design decisions or Figma work, start with [design review](../design-review/SKILL.md). To build from Figma, use [design implementation](../design-implementation/SKILL.md). For a [design and code comparison](../design-implementation/workflows/compare-and-sync.md), check the requested edit scope before changing a component.

- Keep portable components in `public-packages/ui/src`. The app supplies data, navigation, routes and callbacks. Preserve props, variants and type exports. Use relative imports within UI and public subpaths elsewhere.
- Keep contracts in `types.ts`, reusable variants in `styles.ts` and CSS beside the component. Keep style modules independent of implementations. Centralize tokens and resets. Follow [product theming](../repo-product-direction/references/theming.md) and update [DESIGN.md](../../../DESIGN.md) for changed sizes, variants or paths.
- For sections, follow the [section workflow](../repo-sections/SKILL.md) and [section system](../../../docs/dev-studio/section-system.md). Check [business rules](../repo-business/SKILL.md) for publication or ownership changes.
- For new subpaths, update the family barrel and export map, regenerate and check catalogs, then run `pnpm check:exports`.

Run lint, typecheck and affected Vitest tests for the owner. Follow the [verification gates](../../../AGENTS.md#verification-gates). For visual changes, exercise the affected stories and [review the rendered result](#review-in-the-browser) in light, dark and an alternate theme.

## Review in the browser

Use [design review](../design-review/SKILL.md) and the [UI audit](../../../DESIGN.md#ui-review). Approved Figma masters govern appearance and React governs behavior. Compare the [colocated story](../repo-storybook/SKILL.md) (`pnpm storybook`, port 6006) with the app at desktop and narrow widths. For global styles or providers, check Studio and published views in affected themes and accents.

Check keyboard access, visible focus, accessible names and reduced motion. For media, verify the plain hero fallback, readable text, pause controls and validated embed URLs.
