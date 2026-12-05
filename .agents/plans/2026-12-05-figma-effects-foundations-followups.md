# Figma Effects & Foundations Follow-up Plan

**Date:** 2026-12-05  
**Scope:** Background/Aurora component parity, shadow token normalization, serif typography alignment, and dependent Figma section cleanup.  
**Repository:** [devhub-showcase](https://github.com/yusufyilmz/devhub-showcase)  
**Design file:** [MyDevStudio](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio)  
**Target:** Code and Figma agree on one reusable foundation, while preserving all approved Sonnet designs and Opus refinements.

## Operating rules

- This is a **follow-up to** the existing section Sonnet/Opus plans, token audit, and library reconciliation. Do not start a parallel rebuild of sections or design tokens.
- Source of truth for implementation tokens: [`packages/ui/src/styles/tokens`](../../packages/ui/src/styles/tokens). Reuse currently defined Figma variables, styles, and components rather than creating equivalents.
- Work from **code → Figma** where behavior is being changed. Confirm Figma native master and Code Connect parity afterward.
- The [Sections page](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=287-7464) already groups designs by family; keep each family's variants stacked in its own column. Do not duplicate or detach approved masters.
- [Trash / Old Versions](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=371-14881) is archival. Do not promote archived proposals without review.
- Preserve already completed global headers, footers, and Studio Chat; a homepage polish may reuse existing components but must not introduce new homepage-specific primitives.
- **No Figma publish operation** is part of this plan. Code Connect is delivered by committing the mapping and validating the Figma GitHub integration/Dev Mode after push.
- Sonnet handles any required visual reconciliation; Opus checks structure, bindings, code mapping and visual regression. They must not edit the same family at once.
- Use evidence for `[x]` checkboxes: current code diff, Figma node ID, screenshots, Storybook URL, tests, and review note. Existing completed work below is reported by the user, not re-verified here.

## Baseline: reported completed Figma Background work

- [x] **Reported 2026-12-05:** native `MyDevStudio / Background` component, [node 398:8978](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=398-8978), under `13 · Masters / Background` (401:4743).
- [x] **Reported 2026-12-05:** component props `effect = none | aurora` and `variant = default | card | muted | transparent`.
- [x] **Reported 2026-12-05:** Aurora specimen uses `primary` and the live `background.css` geometry: washes at 76% 28% and 18% -10%, 22px dot grid, mask at 77% 42%.
- [x] **Reported 2026-12-05:** [review board 398:8979](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=398-8979) covering 1440 Light/Dark, 375 Copper Turkish, and 375 Light.
- [ ] Verify the Figma master, variable bindings, props and board screenshots are still intact before touching the native component.
- [ ] Treat `packages/ui/src/layout/background/Background.figma.ts` as an **uncommitted local file according to the handoff**; it is not present on the checked default GitHub branch. Check the current local working tree before creating/replacing it.

## Phase A · Background Code Connect and visual parity

**Owner:** Code (Sonnet/engineer) for source changes; Opus for Figma/Dev Mode verification.  
**Dependency:** The reported native Background master already exists.

- [ ] Review the existing local `Background.figma.ts`; map `effect` and `variant` to [Background.tsx](../../packages/ui/src/layout/background/Background.tsx) without generating a duplicate mapping.
- [ ] Check the Figma Code Connect API and exact component ID 398:8978; keep imports aligned to existing package exports and component props.
- [ ] Commit and push `Background.figma.ts` through the normal Git workflow. Record branch/commit/PR; do not use Figma publishing tools.
- [ ] Verify the Figma Dev Mode code snippet after the GitHub/`figma[bot]` integration updates; capture a link/screenshot or a failure note.
- [ ] Compare Figma Aurora and the actual live home hero at **1440 Light, 1440 Dark, 375 Copper Turkish, 375 Light**. Capture side-by-side before/after screenshots.
- [ ] Check wash origin/intensity, dot spacing/mask, theme `primary`, overflow, text contrast, reduced motion and responsive positioning.
- [ ] Adjust the Figma **existing master in place** only if screenshots show a proven difference; never flatten the artwork or invent new colors.

## Phase B · Reusable GlowBackground and SectionFrame option

**Owner:** Code for behavior; Sonnet for intentional application choices; Opus for component mapping/review.  
**Dependency:** Phase A parity verified.

- [ ] Introduce `GlowBackground` as a small typed wrapper rendering `<Background effect="aurora">` in [Background.tsx](../../packages/ui/src/layout/background/Background.tsx), alongside `GradientBackground` and `PatternBackground`.
- [ ] Export `GlowBackground` through [background/index.ts](../../packages/ui/src/layout/background/index.ts) and existing package barrel exports as needed; retain the current folder/index import convention.
- [ ] Add a focused Storybook story for Aurora/glow in default, card, muted and transparent variants, including dark, Copper and responsive examples.
- [ ] Add focused tests for wrapper props forwarding, theme semantic color use, reduced-motion behavior (as appropriate), and default transparency/stacking.
- [ ] Review [SectionFrame](../../packages/ui/src/sections/section/section-frame.tsx), its [types](../../packages/ui/src/sections/section/types.ts), tests and [Code Connect](../../packages/ui/src/sections/section/SectionFrame.figma.ts).
- [ ] Decide the explicit `SectionFrame` opt-in API (`backgroundEffect?: "none" | "glow"`, or a more idiomatic existing prop); **default remains "none"**. Avoid changing default appearance of all 48 authorable section types.
- [ ] Implement the opt-in without nested `section` landmarks, broken accessible names, shifted content, unnecessary decorative DOM semantics or duplicate glow when the parent already has Aurora.
- [ ] Record the specific approved sections that actually need glow. Begin with existing home hero and `SummarySection` behavior as reference, not a blanket migration.
- [ ] Add/update `SectionFrame` Storybook fixture and unit tests for none/glow, nested content, card/muted/transparent treatment, 1440 and 375, and reduced motion.
- [ ] Extend the existing Figma `SectionFrame` master and Code Connect mapping **only once the source API is final**; preserve the component set ID, bindings, and existing instances.
- [ ] Run `pnpm check`, relevant `pnpm test` commands and `pnpm --filter my-dev-studio build` when behavior changes; record exact commands/outcomes.

## Phase C · Replace ad-hoc Figma glow ellipses carefully

**Owner:** Sonnet visuals, Opus technical verification.  
**Dependency:** SectionFrame glow API and Figma Background component are approved.

- [ ] Recount and classify the **reported 593 ad-hoc `Glow` ellipses** in current, approved section boards. Count is a previous audit baseline, not a permanent invariant.
- [ ] Distinguish decorative Aurora stand-ins from intentional bespoke illustrations; replace only semantically equivalent glow layers.
- [ ] Pilot on **two representative section families**, keeping Sonnet originals and Opus approved versions for before/after comparison.
- [ ] Replace eligible glow ellipses with linked `MyDevStudio / Background` instances (`effect=aurora`, `variant=transparent`) placed behind content, using existing primary/color variable bindings.
- [ ] Verify that the instances remain linked, that position/size/clip and stacking do not hide text or create overflow, and that appearance matches the existing approved composition at 1440/768/375.
- [ ] Review Light/Dark/Copper and long Turkish copy where relevant; compare before/after screenshots in each pilot family.
- [ ] Expand family by family after approving pilots. Log each family and changed node IDs; **never run a blind 593-node bulk replacement**.
- [ ] Preserve the [Sections page](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=287-7464) family-column structure and the original component/instance IDs.
- [ ] Mark each family `Done` only when Sonnet visual QA and Opus instance/binding QA both pass.
- [ ] Defer new Figma assets for `mesh`, `orbs`, `grid`, `spotlight`, `waves`, `grain` and unused `pattern`/`overlay`/`gradient` props until an actual page or section uses them.
- [ ] Evaluate folding `Card / Pattern dots` (135:599) into `Background.pattern` **after** a concrete consumption case; use a linked instance, not raw fills.

## Phase D · Shadow tokens: code first

**Owner:** Code changes, then Opus/Figma reconciliation.  
**Dependency:** Independent of Background Phases A/B, but **Figma shadow migration must wait until code choices are final**.

**Current verified on default GitHub branch (2026-12-05):** [theme options](../../packages/config/src/theme/index.ts) include `none | soft | subtle | medium | strong | deep`. [appearance.css](../../packages/ui/src/styles/tokens/appearance.css) defines `--shadow-level` for `none=0`, `soft=1`, `medium=2`, `strong=3`, but no matching `subtle`/`deep` levels. [primitives.css](../../packages/ui/src/styles/tokens/primitives.css) and [tailwind.css](../../packages/ui/src/styles/tokens/tailwind.css) define different `--shadow-*` values.

- [ ] Decide the canonical exposed options. **Recommended:** `none | soft | medium | strong` with levels `0 | 1 | 2 | 3`; remove `subtle` and `deep` unless they have documented distinct design requirements.
- [ ] Update customizer type/options, default/persisted-value migration/fallback and any Storybook controls so old `subtle`/`deep` settings remain safe to load.
- [ ] Audit `appearance.css` for `minimal`, `pronounced` and `dramatic`. Remove **only if** runtime/template/editor usage is absent, then remove stale docs.
- [ ] Choose **one canonical CSS shadow recipe**, based on `tailwind.css` at `--shadow-level: 1`. Reconcile shadow utility classes and direct `var(--shadow-*)` consumers without duplicate declarations, cascade surprises, or self-referential custom properties.
- [ ] Recheck the reported **5 direct variable uses** and **83 utility-class uses**; update exact affected locations and counts from current source before editing.
- [ ] Add tests/visual fixtures verifying none/soft/medium/strong render with increasing intensity, both utility class and direct variable use agree, and dark/Copper contrast remains appropriate.
- [ ] Verify no lingering unsupported `data-shadow` options or dead CSS branches and that `none` truly removes the shadow.
- [ ] Run relevant style checks, `pnpm check`, `pnpm test`, Storybook visual checks and the Studio build if affected.

### Figma shadow normalization

- [ ] After code decisions are merged, define or confirm reusable effect styles `shadow/xs`, `sm`, `md`, `lg`, `xl` and `2xl` matching [tailwind.css](../../packages/ui/src/styles/tokens/tailwind.css) at level 1.
- [ ] Add **one** `shadow-level` variable with None/Soft/Medium/Strong modes (`0/1/2/3`) only if Figma's variable/effect API supports meaningful bindings; otherwise document the exact Figma approximation and maintain matching named effect styles.
- [ ] Recount the **reported 506 custom shadows**, classify which are standard tokens versus intentionally bespoke effects, and create a mapping ledger in the Opus review plan (D2).
- [ ] Pilot 2–3 component families; snap eligible custom effects to shared tokens/styles, compare screenshots and verify no lost effects or detached instances.
- [ ] Migrate the remaining eligible shadows in small batches; preserve intentional custom shadows and document exceptions.
- [ ] Revalidate theme variants, light/dark contrast, radius interactions and all approved section examples.

## Phase E · Serif font decision and code/Figma parity

**Owner:** Product decision, then code and Opus.  
**Dependency:** Independent of Background/Shadow; decide before new typography variants are approved.

**Current evidence:** Figma `MyDevStudio · Font` has `font/body` with Sans=Geist, Serif=Source Serif 4, Mono=Geist Mono. In code, [appearance.css](../../packages/ui/src/styles/tokens/appearance.css) uses `var(--font-serif)` without a fallback, while [system-props.ts](../../packages/ui/src/utils/system-props.ts) uses `var(--font-serif, Georgia, serif)`. A defined global `--font-serif` was not established in the inspected source.

- [ ] Confirm product choice: **A.** adopt Source Serif 4 as the canonical serif and define/load `--font-serif` in code with a safe fallback, **or B.** use Georgia consistently in Figma and code.
- [ ] If A, verify font assets, package/import strategy, licensing and browser support; define the CSS font variable through the existing token system (no additional unrelated theme collection).
- [ ] If B, update the existing Figma `font/body` Serif mode and any relevant named text styles **in place**; do not introduce a second serif variable.
- [ ] Check family/fallback consistency in typography, customizer and Figma linked variables/styles.
- [ ] Test sample pages at 1440/375, including long Turkish headings and body content, checking wrapping, line-height, truncation and layout stability.
- [ ] Record the final choice in the design conventions and update relevant Code Connect examples if they expose typography.

## Final integrated QA and definition of done

- [ ] No changes to the existing approved global Header/Footer and Studio Chat designs.
- [ ] Homepage and `SummarySection` Aurora remain visually consistent with the production renderer; no double glow or broken background stacking.
- [ ] `Background` and `SectionFrame` source APIs, Figma props and Code Connect examples agree.
- [ ] No newly created duplicate background, shadow or serif foundations; reuse tokens in `packages/ui/src/styles/tokens` and the existing 8 Figma variable collections.
- [ ] Only approved semantically equivalent Figma glow/shadow shapes are replaced with linked instances/effect styles; record remaining exceptions.
- [ ] All changed Figma section boards retain their existing family organization and pass screenshots at 1440 and 375 (768 when layout changes).
- [ ] Accessibility: legible copy in relevant themes, keyboard behavior unchanged, decorative layers noninteractive, reduced-motion safe.
- [ ] Final verification log includes `pnpm check`, focused `pnpm test`, relevant Storybook visual checks, Studio build when applicable, links to Figma before/after frames, and any skipped checks with reasons.
- [ ] PRs/commits are linked; checkboxes are updated **only after read-back verification**; Opus completes final acceptance.

## Suggested execution order

1. **Parallel:** Code Connect + Background visual comparison (A); shadow code normalization (D); serif decision (E).
2. **Next:** GlowBackground and explicit SectionFrame API (B), after A.
3. **Then:** Figma glow instance replacement by family (C), after B. Figma shadow token cleanup (D) only after shadow code is final.
4. **Finally:** Opus cross-library QA and documentation. No broad effect-building or unrelated component redesign.

## Evidence and handoff log

| Work item | Owner | Evidence (commit / Figma frame / screenshot / Storybook) | Status |
| --- | --- | --- | --- |
| Background Code Connect | Code → Opus | | Not started |
| Aurora parity screenshots | Opus | | Not started |
| GlowBackground | Code | | Not started |
| SectionFrame opt-in | Code → Sonnet → Opus | | Not started |
| Family glow replacement | Sonnet → Opus | | Not started |
| Shadow presets + CSS canonicalization | Code | | Not started |
| Figma shadow token/style migration | Opus | | Not started |
| Serif decision + alignment | Product → Code → Opus | | Decision pending |
| Final library QA | Opus | | Not started |
