# MyDevStudio Figma Code Connect Plan

December 8, 2026

## 1. Scope and prerequisites

This plan owns Figma Code Connect mappings, mapping inventory, configuration, local validation, authenticated dry-runs and authorized publication.

Execute after:

1. [Figma Design Library Plan](2026-12-08-figma-design-library-plan.md)
2. [Implementation Final Plan](2026-12-08-implementation-final-plan.md)

Figma masters and React component contracts must be approved and stable before creating final mappings.

This plan does not own:

- Figma component redesign.
- Theme or token implementation.
- React component development.
- Package restructuring.
- Page and section implementation.
- Product functionality or release fixes.

Return design gaps to the Figma plan and implementation gaps to the Implementation Final plan.

## 2. Checkout and configuration

Read root and scoped `AGENTS.md` instructions and applicable repository skills.

Use current canonical Figma masters, actual source-owned React exports, approved properties and verified Storybook stories.

Review the current checkout rather than relying on historical paths.

| Configuration | Selection |
| --- | --- |
| `figma.config.json` | Custom component mappings under `code-connect/templates/**/*.figma.ts`, excluding shadcn mappings |
| `figma.shadcn.config.json` | `code-connect/templates/**/*.shadcn.figma.ts` |

Verify these globs against the current checkout before execution. Keep their matches disjoint.

Preserve valid component IDs, React labels, source links and snippet behavior.

## 3. Execution checklist

### P3.1 — Establish final mapping inventory

- [ ] Inventory approved reusable Figma component masters and sets.
- [ ] Inventory eligible unique React public exports.
- [ ] Resolve final component ownership and import paths.
- [ ] Identify existing, missing, obsolete and duplicate mappings.
- [ ] Compare finalized properties, slots and variants.
- [ ] Confirm publication eligibility and accessible source revisions.
- [ ] Exclude archived alternatives, decorative assets, arbitrary page frames and nonvisual utilities.
- [ ] Record blocked components without creating speculative mappings.

Use the approved inventory and handoff records from the first two plans.

### P3.2 — Reconcile existing mappings

- [ ] Review existing mapping files against finalized React paths.
- [ ] Update obsolete imports and component names.
- [ ] Reconcile mappings affected by Typography and other category migrations.
- [ ] Reconcile generalized homepage and page components.
- [ ] Verify Button, StudioButton and CTABlock pilot mappings.
- [ ] Verify determinate Progress mapping and variant behavior.
- [ ] Preserve stable Figma component IDs and keys.
- [ ] Remove duplicate or obsolete records only after checking their consumers.

### P3.3 — Create missing mappings

Work in Figma ownership order:

1. Core and Typography.
2. Actions and Cards.
3. Forms and Overlays.
4. Feedback and Layout.
5. Planning and Socials.
6. Editors, Displays and Navigation.
7. Chat and Customizers.
8. Reusable Sections.

- [ ] Create mappings for approved missing UI components.
- [ ] Connect reusable generic components rather than homepage-specific wrappers.
- [ ] Connect newly implemented component families.
- [ ] Connect eligible reusable section masters.
- [ ] Keep custom and shadcn contracts separate.
- [ ] Avoid connecting arbitrary page compositions without an independent reusable React contract.

### P3.4 — Map properties and variants

- [ ] Map meaningful Figma variant values to supported React props.
- [ ] Map text and boolean properties.
- [ ] Map supported nested component swaps and slots.
- [ ] Verify defaults, optional properties and fallback behavior.
- [ ] Verify responsive and theme-dependent variants where relevant.
- [ ] Verify snippets use actual public component exports.
- [ ] Require one reviewed record per canonical node and React label unless a non-conflicting variant split is justified.

Do not introduce unsupported React props solely to satisfy a mapping.

### P3.5 — Validate local mappings

Run the applicable strict parsing commands from the selected checkout using the installed CLI:

```sh
pnpm exec figma connect parse --config figma.config.json --skip-update-check --exit-on-unreadable-files
pnpm figma:shadcn:parse
```

Verify the installed CLI supports the applicable flags.

- [ ] Validate both configurations independently.
- [ ] Verify canonical target IDs and React labels.
- [ ] Check duplicate targets and variant collisions.
- [ ] Verify reported source paths exist.
- [ ] Verify public named imports resolve.
- [ ] Inspect generated snippets for meaningful variants.
- [ ] Validate JSX fixtures and supported prop values.
- [ ] Run applicable typecheck and focused Storybook checks.
- [ ] Keep parser output temporary.
- [ ] Record actual validation results.

Separate local parsing success from authenticated validation and published coverage.

### P3.6 — Authenticated dry-run

Use authorized credentials and verify the actual Figma workspace entitlement, seat, permissions and library eligibility.

```sh
pnpm exec figma connect publish --dry-run --config figma.config.json --skip-update-check --exit-on-unreadable-files
pnpm figma:shadcn:check
```

- [ ] Verify both intended configurations.
- [ ] Verify the exact target library and reviewed source revision.
- [ ] Verify masters are accessible and publishable.
- [ ] Confirm explicit successful dry-run results.
- [ ] Resolve reported mapping errors.
- [ ] Keep secrets out of logs and output.
- [ ] Do not treat dry-run success as successful publication.

### P3.7 — Publish and verify Dev Mode

Require explicit authorization before publishing or unpublishing Figma libraries or Code Connect mappings.

- [ ] Publish the approved pilot first.
- [ ] Verify exact component node IDs in Dev Mode.
- [ ] Verify component names, React labels, public imports and source links.
- [ ] Verify selected snippets and representative variant behavior.
- [ ] Expand publication only after successful pilot verification.
- [ ] Record the source revision, target IDs and verified published count.
- [ ] Stop expansion if published mappings differ from approved contracts.
- [ ] Obtain separate approval for any required source push.

References:

- [Figma Code Connect documentation](https://developers.figma.com/docs/code-connect/)
- [Figma Code Connect CLI reference](https://developers.figma.com/docs/code-connect/cli-reference/)

## 4. Coverage reporting

Track independent metrics:

| Metric | Definition |
| --- | --- |
| Eligible Figma masters | Approved reusable components with an independent design contract |
| Eligible React exports | Unique source-owned public components |
| Local mappings | Valid local Code Connect records |
| Verified property coverage | Supported properties and variants with checked snippets |
| Published mappings | Successfully published records |
| Dev Mode verified | Published records with verified Dev Mode readback |
| Blocked | Components awaiting design, implementation or eligibility decisions |

Do not treat the number of Figma variants as the number of independent React components.

## 5. Preserved evidence

Historical December 8 local validation used Figma CLI 2.1.1 and strict-parsed:

- 145 custom mappings.
- 24 shadcn mappings.
- 169 distinct target nodes and resolved source paths.

The December 7 audit recorded 387 active masters or sets, 59 archived records, 877 tracked icons and 212 inventory rows awaiting disposition.

These are historical measurements. Refresh relevant denominators and evidence after final library and repository restructuring.

Published mappings and Dev Mode verification remain separate gates.

## 6. Evidence and handoff

Record one compact evidence row per reviewed component family:

`Date | Owner | Figma node/key | React source/export | Mapping file | Props/variants | Local parse | Dry-run | Dev Mode | Verdict`

Do not duplicate the design or implementation inventories.

Return unresolved design decisions to the [Figma Design Library plan](2026-12-08-figma-design-library-plan.md) and missing React behavior to the [Implementation Final plan](2026-12-08-implementation-final-plan.md).

## 7. Completion criteria

The Code Connect plan is complete when:

- All eligible approved reusable families have valid mappings or documented exclusions.
- Source paths and public imports reflect the finalized package structure.
- Supported properties and variants are verified.
- Both local configurations pass strict validation.
- Authenticated dry-runs succeed.
- Authorized published mappings are verified in Dev Mode.
- Remaining blockers are explicitly accepted.

No component redesign or React implementation should be performed as part of this plan.
