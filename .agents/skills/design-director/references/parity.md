# Component and implementation checks

Use only the sections needed for the requested claim. Follow the host's audit and verification commands when defined. Keep one record per family.

## Reuse and ownership

Trace the visible surface from a real screen or fixture into its owner. Compare public exports, props, defaults, slots, supported combinations and consumers with the approved component. A wrapper can own spacing while a nested component owns elevation. Confirm the actual import and style owner before proposing a fix.

Classify the smallest fit as reuse, compose, extend shared or product-specific. Keep distinct semantic roles separate even if they look alike. For sections, verify supported layouts and content against the actual renderer, schema and editable fields. Distinguish renderable options from proposals.

## Visual and behavioral evidence

- Use the [review workflow](../workflows/design-code-review.md#match-the-same-experience) for a full comparison. For a single state check the actual trigger, expected transition and destination. Exercise applicable loading, empty, error, permission and recovery paths. Preserve entered values and distinguish simulated outcomes from confirmed results.
- Trace semantic roles through aliases, units, inherited settings and computed styles. Check theme, density, typography, geometry, elevation and decoration independently. Inspect complete effect stacks, masks, gradients and opacity. Check that overrides stay local. Report the smallest missing role before changing foundations.
- Use [visual quality](visual-quality.md) for contrast, interaction and motion evidence. A native-only review needs no story changes. For implemented UI follow the [Storybook workflow](../../repo-storybook/SKILL.md). Run `/ui-review` only through the installed skill against running Storybook. Report what actually ran.

## Handoff

For Code Connect, check [the active configuration](../../../../figma.config.json) and [mapping procedure](../../../../public-packages/ui/docs/storybook.md#code-connect-migration). Exclude review wrappers and ineligible targets. Compare default and non-default snippets with the public import, prop names, values, slots and swaps. Keep local parse, authenticated dry run, remote association and inspected Dev Mode output separate. Publication needs explicit permission.

Use the [family report](figma-review.md#report-one-result-per-family) for a full review. Record which variants were inspected structurally and which were rendered. A visually sound default can still hide an unusable interaction or wrong alias.

Keep one record per finding, including intentional differences and their rationale. A missing integration limits only claims that need it. Follow the [batch report](../../../../DESIGN.md#batch-report) for counts and remaining work.
