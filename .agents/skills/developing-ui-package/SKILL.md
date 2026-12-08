---
name: developing-ui-package
description: "Change shared controls, themes, CSS, providers, portfolio sections
  or editors in @shared/ui."
---

# Shared UI

Find the closest composition with bounded catalog lookup. Confirm props and public imports in the [UI manifest](../../../packages/ui/package.json) and source. Consult the [source map](references/map.md) when ownership is unclear. The app supplies data, routes and callbacks.

- Preserve props, variants and type exports. Use relative imports within UI and declared subpaths across packages. Keep contracts in `types.ts`, reusable variants in `styles.ts`, component CSS beside the component, and global tokens and resets centralized. Style modules stay independent of component implementations.
- Follow [product theming](../mydevstudio-product-direction/references/theming.md) and [DESIGN.md](../../../DESIGN.md). Approved Figma masters govern appearance and React governs behavior. Update the design guide for changed sizes, variants or paths. Preserve keyboard access, visible focus, accessible names and reduced motion.
- For sections, follow the [section skill](../mydevstudio-sections/SKILL.md) and [section system](../../../docs/dev-studio/section-system.md). For publication or ownership changes use the [business rules](../mydevstudio-business/SKILL.md).
- For new subpaths update the export map and family barrel, then generate and check catalogs and run `pnpm check:exports`.

For media, preserve the plain hero fallback, readable text, pause controls, reduced motion and validated embed URLs.

Run the UI package's typecheck, lint and affected Vitest tests. Exercise the colocated story at desktop and narrow widths. For global style or provider changes, check the consuming Studio and published views in the affected themes and accents.
