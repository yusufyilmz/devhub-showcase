# Theme and appearance

Use the [shared foundation](../../../../packages/theme/src/foundation.css) through [the UI entry](../../../../packages/ui/src/styles/foundation.css). Load one foundation per document. Keep app preferences and published portfolio settings independent.

- Use `data-theme` for Platform or Studio, `data-mode` for light or dark and `data-brand` for an optional color. Pair semantic backgrounds with their foregrounds. Keep publication-specific `data-portfolio-theme` and RGB adapters intact.
- Use [shared option lists](../../../../packages/config/src/theme/index.ts) and their types for supported values. Apply local overrides with `ThemeScope` from `@shared/ui/theme-scope`. Preserve the existing store, bootstrap and save path.
- Use [spacing utilities](../../../../packages/theme/src/tokens/sizing/spacing-utilities.css) such as `gap-md` and `p-sm`. Check the declared utility before using a directional class. Follow [DESIGN.md](../../../../DESIGN.md#effects-and-motion-variables) for shadows, materials, effect intensity, motion and reduced motion.
- Import the dialog, options and typed effect lists from `@shared/ui/appearance`. Use `@shared/ui/theme-customizer` and `@shared/ui/component-customizer` for their respective previews. Keep persistence in the host.
- Verify light, dark and an alternate brand in `pnpm storybook`. Check density, radius, keyboard focus, motion and portaled controls, then check the consuming app and its saved appearance. Inspect the published theme separately when affected.
