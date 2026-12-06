# MyDevStudio — Shadow tokens: code reconciliation before Figma

**v6 scope note:** Deferred shared-foundation work. Preserve historical evidence and existing owners; resume only on explicit request. Page ownership follows the [current program](2026-12-05-figma-templates-create-program.md).

> **Status (2026-12-06):** code phases 1–2 implemented; see the §13 execution log in `2026-12-05-figma-effects-foundations-followups.md`. Previously: OPEN / NOT IMPLEMENTED. These are engineering follow-up tasks, not authorization to modify active Figma variables while Sonnet is working. Check off only after real source edits and passing evidence.  
> **Source of truth:** [`packages/config/src/theme/index.ts`](../../packages/config/src/theme/index.ts), [`packages/ui/src/styles/tokens/appearance.css`](../../packages/ui/src/styles/tokens/appearance.css), [`packages/ui/src/styles/tokens/primitives.css`](../../packages/ui/src/styles/tokens/primitives.css), and [`packages/ui/src/styles/tokens/tailwind.css`](../../packages/ui/src/styles/tokens/tailwind.css).  
> **Verified baseline:** 2026-12-05 on the repository default branch. The Figma file currently has no dedicated `shadow` collection among the eight inspected variable collections. Re-read all files before editing because Sonnet's token work and the repo are evolving.

## Problem and recommended design decision

The customizer currently offers `none`, `soft`, `subtle`, `medium`, `strong`, `deep`. CSS defines `none`, `soft`, `subtle`, `medium`, `strong`, **not** `deep`. `subtle` and `soft` both set `--shadow-level: 1`. The unused `minimal`, `pronounced` and `dramatic` CSS blocks implement an alternate set of levels and shadow geometry. `primitives.css` also defines fixed `--shadow-*` values while `tailwind.css` contains a dynamically scaled `@theme inline` shadow scale. This makes some direct `var(--shadow-*)` usages diverge from Tailwind `shadow-*` utilities.

**Recommended canonical option set:** `none: 0`, `soft: 1`, `medium: 2`, `strong: 3`. Remove `subtle` and `deep` from the customizer **unless** product requirements explicitly need six distinct levels. This matches the proposed Figma shadow-level modes. Keep actual visible shadow intensity and geometry consistent across Tailwind utilities and direct CSS variable consumers. Do not silently change a persisted preference without a safe fallback.

## Phase 1 — inspect and decide in code

- [x] Re-read `config/src/theme/index.ts` (actual path `packages/config/src/theme/index.ts`) and search current components, tests, snapshots, persistence, docs and Storybook for each shadow preset.
- [x] Confirm whether `deep` is still exposed and has no `[data-shadow="deep"]` rule; either implement a unique `--shadow-level` **or** remove it from options. Preferred: remove it for a four-level scale.
- [x] Confirm `subtle` currently duplicates `soft` (`--shadow-level: 1`); either give it a distinct useful level **or** remove it. Preferred: remove it.
- [x] Confirm that `minimal`, `pronounced`, and `dramatic` are not used by other data attributes or deep links; remove dead declarations only after a usage search.
- [x] Decide persisted-value fallback for obsolete `subtle` and `deep` preferences: e.g. map `subtle → soft` and `deep → strong` when reading old settings, if persisted values exist.
- [x] Record the final supported values in project theming documentation and any UI option labels; avoid drift between option lists, data attributes and tokens.

## Phase 2 — unify shadow token implementation

- [x] Establish `packages/ui/src/styles/tokens/tailwind.css` (`@theme inline`) as the canonical **visible** `shadow/xs`, `shadow/sm`, `shadow/md`, `shadow/lg`, `shadow/xl`, `shadow/2xl` scale at level 1.
- [x] Remove or align the duplicate `:root` `--shadow-*` definitions in `primitives.css` so the five direct usages (count supplied for this follow-up; remeasure against current source) render equivalently to `shadow-*` utility consumers under the same `--shadow-level`.
- [ ] Check the actual CSS cascade and generated Tailwind behavior, including `@theme inline`; do not assume two declarations with the same name are semantically interchangeable after compilation.
- [x] Keep default level 1 and define `[data-shadow="none"]` as 0, `soft` as 1, `medium` as 2, `strong` as 3 in `appearance.css`.
- [x] Remove obsolete `subtle`, `minimal`, `pronounced`, and `dramatic` shadow CSS after reference audit, and address `deep` according to the final options decision.
- [ ] Verify `none` produces no box shadow for both direct variables and utilities, and that soft/medium/strong have visibly distinct intensity without clipping or excessive opacity.
- [ ] Confirm inset, drop and text shadow primitives remain intentional: do not automatically replace them with box-shadow definitions.

## Phase 3 — verification and release

- [ ] Verify all shadow preset choices in the live appearance customizer; check stored old values, fallback handling and SSR hydration if applicable.
- [ ] Compare representative Card, Button, SectionFrame, Dialog and overlay treatments in light, dark and Copper where relevant.
- [x] Run `pnpm check` and capture results; address failures introduced by these changes.
- [x] Run `pnpm test` or relevant focused tests, including CSS/theme snapshot or token tests; capture results.
- [x] Run `pnpm --filter my-dev-studio build` if the Studio app's visible behavior was modified; capture results.
- [ ] Check that both `shadow-*` classes and direct `var(--shadow-*)` values vary together for every supported `data-shadow` level.
- [x] Update theme and styling docs with the final supported options and exact design-to-code mapping.

## Phase 4 — Figma integration: **only after code is approved**

- [ ] Check with Sonnet that its ongoing Figma variable migration is complete; re-audit collections before adding anything.
- [x] Confirm a compatible `shadow-level` variable does not already exist. Reuse an existing variable instead of duplicating it.
- [ ] If code remains the canonical four-level set, create **one** `shadow-level` number variable with modes `None=0`, `Soft=1`, `Medium=2`, `Strong=3` and appropriate scopes/code syntax; do not make six unused modes.
- [x] Document `shadow/xs…2xl` specimens at **level 1** using the canonical `tailwind.css` geometry; use Figma effect styles or approved bindings for effects that cannot be represented directly by number variables.
- [ ] Verify visual parity between Figma light/dark/Copper specimens and real React/Storybook components at the selected level.
- [ ] Opus reviews the variable linkage, native Figma effect styles, visual parity, and a documented distinction between static Figma behavior and actual runtime theme switches.
- [ ] Record verified Figma collection/style IDs and attach screenshot/source evidence in the token audit and both role plans; do not mark the code/Figma sync complete before this step.

## Handoff prompts

**Code implementer:**

```text
Read .agents/plans/2026-12-05-shadow-tokens-code-reconciliation.md.
Audit the current source, make the canonical four-option shadow presets consistent,
remove only verified dead CSS, unify direct shadow vars with Tailwind utilities,
add compatibility for saved values if needed, run checks/tests/build, and record evidence.
Do not change Figma variables while Sonnet is editing them.
```

**Figma reviewer (after code merges):**

```text
Read the verified code outcome and the shadow plan. Re-audit Figma variables
before creating anything. Bind/reuse the canonical shadow level and effect scale;
verify Card, Button and SectionFrame in light/dark/Copper with real code references.
```
