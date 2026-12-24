# repo-ui in this repository

- Find exports with `pnpm --silent lookup Button --package @mystudio/ui --limit 1 --max-tokens 1000`. Confirm props and imports in the [manifest](../../../../public-packages/ui/package.json) and source. Check the [source map](map.md) if ownership is unclear.
- Portable components live in `public-packages/ui/src`. Contracts go in `types.ts`, reusable variants in `styles.ts` and CSS beside the component. Keep style modules independent of implementations. Use relative imports within UI and public subpaths elsewhere.
- Follow [product theming](../../repo-product-direction/references/theming.md), the [approved design and affected states](../../../../DESIGN.md#ui-review) and the [Storybook prerequisites](../../../../AGENTS.md#storybook).
- For sections, follow the [section workflow](../../repo-sections/SKILL.md) and [section system](../../../../docs/dev-studio/section-system.md). Check [business rules](../../repo-business/SKILL.md) for publication or ownership changes.
- For new subpaths, update the family barrel, run `pnpm generate:exports`, regenerate and check catalogs, then run `pnpm check:exports`.
- `pnpm storybook` serves the [colocated stories](../../repo-storybook/SKILL.md) on port 6006. For global styles or providers, check Studio and published views in affected themes and accents. Media includes the plain hero fallback.
- The rendered review uses the [visual acceptance checklist](../../../../DESIGN.md#visual-acceptance-checklist), approved examples from [page art direction](../../design-review/workflows/page-art-direction.md#choose-a-reference) and English and Turkish text.
