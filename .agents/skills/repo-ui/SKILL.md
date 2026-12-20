---
name: repo-ui
description: Use when building or reviewing MyDevStudio layouts or @shared/ui
  controls, themes, CSS, providers, sections and editors in the browser or Storybook.
disable-model-invocation: true
---

# MyDevStudio UI

Find the closest composition with `pnpm --silent cli:lookup Button --package @shared/ui --limit 1 --max-tokens 1000`. Replace `Button` with the target export. Confirm props and imports in the [manifest](../../../packages/ui/package.json) and source. Check the [source map](references/map.md) if ownership is unclear.

## Build or change UI

- Keep portable components in `packages/ui/src`. The app supplies data, navigation, routes and callbacks. Preserve props, variants and type exports. Use relative imports within UI and public subpaths elsewhere.
- Keep contracts in `types.ts`, reusable variants in `styles.ts` and CSS beside the component. Keep style modules independent of implementations. Centralize tokens and resets. Follow [product theming](../repo-product-direction/references/theming.md) and update [DESIGN.md](../../../DESIGN.md) for changed sizes, variants or paths.
- For sections, follow the [section workflow](../repo-sections/SKILL.md) and [section system](../../../docs/dev-studio/section-system.md). Check [business rules](../repo-business/SKILL.md) for publication or ownership changes.
- For new subpaths, update the family barrel and export map, regenerate and check catalogs, then run `pnpm check:exports`.

Run lint, typecheck and affected Vitest tests for the owner. Follow the [verification gates](../../../AGENTS.md#verification-gates).

## Review in the browser

Use [Design Director](../design-director/SKILL.md) and the [UI audit](../../../DESIGN.md#ui-review). Approved Figma masters govern appearance and React governs behavior. Compare the [colocated story](../repo-storybook/SKILL.md) (`pnpm storybook`, port 6006) with the app at desktop and narrow widths. For global styles or providers, check Studio and published views in affected themes and accents.

Check keyboard access, visible focus, accessible names and reduced motion. For media, verify the plain hero fallback, readable text, pause controls and validated embed URLs.
