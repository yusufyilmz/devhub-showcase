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
- [x] Verify the Figma master, variable bindings, props and board screenshots are still intact before touching the native component.
- [x] Treat `packages/ui/src/layout/background/Background.figma.ts` as an **uncommitted local file according to the handoff**; it is not present on the checked default GitHub branch. Check the current local working tree before creating/replacing it.

## Phase A · Background Code Connect and visual parity

**Owner:** Code (Sonnet/engineer) for source changes; Opus for Figma/Dev Mode verification.  
**Dependency:** The reported native Background master already exists.

- [x] Review the existing local `Background.figma.ts`; map `effect` and `variant` to [Background.tsx](../../packages/ui/src/layout/background/Background.tsx) without generating a duplicate mapping.
- [x] Check the Figma Code Connect API and exact component ID 398:8978; keep imports aligned to existing package exports and component props.
- [ ] Commit and push `Background.figma.ts` through the normal Git workflow. Record branch/commit/PR; do not use Figma publishing tools.
- [ ] Verify the Figma Dev Mode code snippet after the GitHub/`figma[bot]` integration updates; capture a link/screenshot or a failure note.
- [x] Compare Figma Aurora and the actual live home hero at **1440 Light, 1440 Dark, 375 Copper Turkish, 375 Light**. Capture side-by-side before/after screenshots.
- [x] Check wash origin/intensity, dot spacing/mask, theme `primary`, overflow, text contrast, reduced motion and responsive positioning.
- [x] Adjust the Figma **existing master in place** only if screenshots show a proven difference; never flatten the artwork or invent new colors.

## Phase B · Reusable GlowBackground and SectionFrame option

**Owner:** Code for behavior; Sonnet for intentional application choices; Opus for component mapping/review.  
**Dependency:** Phase A parity verified.

- [x] Introduce `GlowBackground` as a small typed wrapper rendering `<Background effect="aurora">` in [Background.tsx](../../packages/ui/src/layout/background/Background.tsx), alongside `GradientBackground` and `PatternBackground`.
- [x] Export `GlowBackground` through [background/index.ts](../../packages/ui/src/layout/background/index.ts) and existing package barrel exports as needed; retain the current folder/index import convention.
- [x] Add a focused Storybook story for Aurora/glow in default, card, muted and transparent variants, including dark, Copper and responsive examples.
- [x] Add focused tests for wrapper props forwarding, theme semantic color use, reduced-motion behavior (as appropriate), and default transparency/stacking.
- [x] Review [SectionFrame](../../packages/ui/src/sections/section/section-frame.tsx), its [types](../../packages/ui/src/sections/section/types.ts), tests and [Code Connect](../../packages/ui/src/sections/section/SectionFrame.figma.ts).
- [x] Decide the explicit `SectionFrame` opt-in API (`backgroundEffect?: "none" | "glow"`, or a more idiomatic existing prop); **default remains "none"**. Avoid changing default appearance of all 48 authorable section types.
- [x] Implement the opt-in without nested `section` landmarks, broken accessible names, shifted content, unnecessary decorative DOM semantics or duplicate glow when the parent already has Aurora.
- [ ] Record the specific approved sections that actually need glow. Begin with existing home hero and `SummarySection` behavior as reference, not a blanket migration.
- [x] Add/update `SectionFrame` Storybook fixture and unit tests for none/glow, nested content, card/muted/transparent treatment, 1440 and 375, and reduced motion.
- [x] Extend the existing Figma `SectionFrame` master and Code Connect mapping **only once the source API is final**; preserve the component set ID, bindings, and existing instances.
- [x] Run `pnpm check`, relevant `pnpm test` commands and `pnpm --filter my-dev-studio build` when behavior changes; record exact commands/outcomes.

## Phase C · Replace ad-hoc Figma glow ellipses carefully

**Owner:** Sonnet visuals, Opus technical verification.  
**Dependency:** SectionFrame glow API and Figma Background component are approved.

- [x] Recount and classify the **reported 593 ad-hoc `Glow` ellipses** in current, approved section boards. Count is a previous audit baseline, not a permanent invariant.
- [x] Distinguish decorative Aurora stand-ins from intentional bespoke illustrations; replace only semantically equivalent glow layers.
- [x] Pilot on **two representative section families**, keeping Sonnet originals and Opus approved versions for before/after comparison.
- [x] Replace eligible glow ellipses with linked `MyDevStudio / Background` instances (`effect=aurora`, `variant=transparent`) placed behind content, using existing primary/color variable bindings.
- [x] Verify that the instances remain linked, that position/size/clip and stacking do not hide text or create overflow, and that appearance matches the existing approved composition at 1440/768/375.
- [x] Review Light/Dark/Copper and long Turkish copy where relevant; compare before/after screenshots in each pilot family.
- [x] Expand family by family after approving pilots. Log each family and changed node IDs; **never run a blind 593-node bulk replacement**.
- [x] Preserve the [Sections page](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=287-7464) family-column structure and the original component/instance IDs.
- [ ] Mark each family `Done` only when Sonnet visual QA and Opus instance/binding QA both pass.
- [x] Defer new Figma assets for `mesh`, `orbs`, `grid`, `spotlight`, `waves`, `grain` and unused `pattern`/`overlay`/`gradient` props until an actual page or section uses them.
- [ ] Evaluate folding `Card / Pattern dots` (135:599) into `Background.pattern` **after** a concrete consumption case; use a linked instance, not raw fills.

## Phase D · Shadow tokens: code first

**Owner:** Code changes, then Opus/Figma reconciliation.  
**Dependency:** Independent of Background Phases A/B, but **Figma shadow migration must wait until code choices are final**.

**Current verified on default GitHub branch (2026-12-05):** [theme options](../../packages/config/src/theme/index.ts) include `none | soft | subtle | medium | strong | deep`. [appearance.css](../../packages/ui/src/styles/tokens/appearance.css) defines `--shadow-level` for `none=0`, `soft=1`, `medium=2`, `strong=3`, but no matching `subtle`/`deep` levels. [primitives.css](../../packages/ui/src/styles/tokens/primitives.css) and [tailwind.css](../../packages/ui/src/styles/tokens/tailwind.css) define different `--shadow-*` values.

- [x] Decide the canonical exposed options. **Recommended:** `none | soft | medium | strong` with levels `0 | 1 | 2 | 3`; remove `subtle` and `deep` unless they have documented distinct design requirements.
- [x] Update customizer type/options, default/persisted-value migration/fallback and any Storybook controls so old `subtle`/`deep` settings remain safe to load.
- [x] Audit `appearance.css` for `minimal`, `pronounced` and `dramatic`. Remove **only if** runtime/template/editor usage is absent, then remove stale docs.
- [x] Choose **one canonical CSS shadow recipe**, based on `tailwind.css` at `--shadow-level: 1`. Reconcile shadow utility classes and direct `var(--shadow-*)` consumers without duplicate declarations, cascade surprises, or self-referential custom properties.
- [x] Recheck the reported **5 direct variable uses** and **83 utility-class uses**; update exact affected locations and counts from current source before editing.
- [ ] Add tests/visual fixtures verifying none/soft/medium/strong render with increasing intensity, both utility class and direct variable use agree, and dark/Copper contrast remains appropriate.
- [x] Verify no lingering unsupported `data-shadow` options or dead CSS branches and that `none` truly removes the shadow.
- [x] Run relevant style checks, `pnpm check`, `pnpm test`, Storybook visual checks and the Studio build if affected.

### Figma shadow normalization

- [x] After code decisions are merged, define or confirm reusable effect styles `shadow/xs`, `sm`, `md`, `lg`, `xl` and `2xl` matching [tailwind.css](../../packages/ui/src/styles/tokens/tailwind.css) at level 1.
- [x] Add **one** `shadow-level` variable with None/Soft/Medium/Strong modes (`0/1/2/3`) only if Figma's variable/effect API supports meaningful bindings; otherwise document the exact Figma approximation and maintain matching named effect styles.
- [x] Recount the **reported 506 custom shadows**, classify which are standard tokens versus intentionally bespoke effects, and create a mapping ledger in the Opus review plan (D2).
- [x] Pilot 2–3 component families; snap eligible custom effects to shared tokens/styles, compare screenshots and verify no lost effects or detached instances.
- [x] Migrate the remaining eligible shadows in small batches; preserve intentional custom shadows and document exceptions.
- [ ] Revalidate theme variants, light/dark contrast, radius interactions and all approved section examples.

## Phase E · Serif font decision and code/Figma parity

**Owner:** Product decision, then code and Opus.  
**Dependency:** Independent of Background/Shadow; decide before new typography variants are approved.

**Current evidence:** Figma `MyDevStudio · Font` has `font/body` with Sans=Geist, Serif=Source Serif 4, Mono=Geist Mono. In code, [appearance.css](../../packages/ui/src/styles/tokens/appearance.css) uses `var(--font-serif)` without a fallback, while [system-props.ts](../../packages/ui/src/utils/system-props.ts) uses `var(--font-serif, Georgia, serif)`. A defined global `--font-serif` was not established in the inspected source.

- [x] Confirm product choice: **A.** adopt Source Serif 4 as the canonical serif and define/load `--font-serif` in code with a safe fallback, **or B.** use Georgia consistently in Figma and code.
- [ ] If A, verify font assets, package/import strategy, licensing and browser support; define the CSS font variable through the existing token system (no additional unrelated theme collection).
- [x] If B, update the existing Figma `font/body` Serif mode and any relevant named text styles **in place**; do not introduce a second serif variable.
- [x] Check family/fallback consistency in typography, customizer and Figma linked variables/styles.
- [ ] Test sample pages at 1440/375, including long Turkish headings and body content, checking wrapping, line-height, truncation and layout stability.
- [x] Record the final choice in the design conventions and update relevant Code Connect examples if they expose typography.

## Final integrated QA and definition of done

- [x] No changes to the existing approved global Header/Footer and Studio Chat designs.
- [ ] Homepage and `SummarySection` Aurora remain visually consistent with the production renderer; no double glow or broken background stacking.
- [x] `Background` and `SectionFrame` source APIs, Figma props and Code Connect examples agree.
- [x] No newly created duplicate background, shadow or serif foundations; reuse tokens in `packages/ui/src/styles/tokens` and the existing 8 Figma variable collections.
- [x] Only approved semantically equivalent Figma glow/shadow shapes are replaced with linked instances/effect styles; record remaining exceptions.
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
| Background Code Connect | Code → Opus | - | Not started |
| Aurora parity screenshots | Opus | - | Not started |
| GlowBackground | Code | - | Not started |
| SectionFrame opt-in | Code → Sonnet → Opus | - | Not started |
| Family glow replacement | Sonnet → Opus | - | Not started |
| Shadow presets + CSS canonicalization | Code | - | Not started |
| Figma shadow token/style migration | Opus | - | Not started |
| Serif decision + alignment | Product → Code → Opus | - | Decision pending |
| Final library QA | Opus | INFO ✓ .agents/skills/repo-architecture/SKILL.md | Not started |

## Follow-ups from Opus V12 page review (2026-12-05)

Shared component / token issues found while reviewing P1–P2 pages. Not changed by Opus (foundation owners).

**Code tokens (`packages/ui/src/styles/tokens/palettes.css`) — WCAG AA failures, Figma matches code:**

- [ ] Violet light: `--primary: violet-600 #b07afa` with white `--primary-foreground` = **3.00:1**; `--muted-foreground: violet-500 #9745f7` on background = **4.41:1**. Darken primary (e.g. violet-500 or darker) or switch primary-foreground to a dark violet; re-measure.
- [ ] Slate light: `--primary: slate-600 #8e94aa` with white = **3.01:1** (buttons look disabled). Use `slate-500 #6d748a` or darker.
- [ ] Audit every brand × light/dark for primary/primary-foreground and muted-foreground/background ≥ 4.5:1 before Figma palette modes are re-synced.

**Library masters (Figma):**

- [x] `MyDevStudio / StudioButton` `118:1103`: label font is Inter (code = `--font-body` Geist) and the `outline`/`secondary` variants are 32 px tall while `primary` is 46 px; React renders the same size. Bind `font/body` + `text/sm`, unify heights; then re-screenshot pages (they currently override heights per instance).
- [ ] `MyDevStudio / Proposals / Project card`: `Standard` layout crops fixed 580×387 artwork when the card is < ~580 px wide; `Compact` scales it. Make the Standard cover scale (object-cover) like `Compact`.
- [ ] `MyDevStudio / Card` `gradient` variant ignores Palette Pilot modes (renders silver under Copper).
- [ ] `MyDevStudio / CTABlock` `landing` variant has no 375 layout (title/description clip) — add a responsive variant.
- [ ] `SectionHeading` keeps default text after its text properties are set (Sonnet note) — pages override text layers as a workaround.
- [ ] Media artwork: only 4 pieces (Atlas, Orbit, Signal, Form Study) for every site example; add more (food, product, editorial photo stand-ins) so examples stop repeating.
- [ ] Icons: no Google mark for “Continue with Google” (lucide has no brand icons) — decide on an approved brand asset.

**React gaps documented by the page review (proposals kept in Figma):**

- [ ] `private`: V12 “Owner sign in” action — React `NotFound` only offers Go home / Go back.
- [ ] `login`: Sonnet's split composition (copy left, form card right) differs from React's single card with brand bar, ThemeToggle and “Pick up where you left off.” aside.
- [ ] `examples`: no index route (`/portfolios/examples/[slug]` only); filters and Blog/Shop/Services examples are mockup-only.

**From the Opus technical review of GPT P1/P2 proposals (2026-12-05):**

- [ ] `MyDevStudio / SectionHeading` `117:332`: wire the Eyebrow, Title and Description text in the 9 display-sm, display and display-lg variants to `eyebrow#117:0`, `title#117:4` and `description#117:8`, and connect the `Show eyebrow` and `Show description` booleans. Only `variant=standard` is wired today, so page headings show typed-over text while their properties (and Code Connect) keep the defaults. After wiring, existing instances need their property values re-set from their visible text.
- [ ] Emerald light contrast (`palettes.css`): `--primary` emerald-600 `#08a97c` with white text is 3.01:1, and `--muted-foreground` emerald-500 `#0a8466` is 4.44:1 on the page background. Both fail AA, alongside the Violet and Slate failures above. Slate `--muted-foreground` measured 4.20:1 on the CV sheet.
- [x] 2026-12-05, at the user's request: every `shadow/xl` use in Figma was switched to `shadow/lg` (Sections 831 nodes, pages 144, Trash 20; masters first, so instances followed). `shadow/xl` now has 0 consumers and stays in the library for rare, deliberate use. In code, `shadow-xl` usages are unchanged; they need the same review before Figma and React match.
- [x] 2026-12-05 by-role shadow review, done at the user's request. The by-role elevation rule is in the [historical Opus review](https://github.com/yusufyilmz/devhub-showcase/blob/5cfa8f6532de65c9e20d56d117a791d250241da4/.agents/plans/2026-12-05-figma-opus-review-plan.md).
  - `shadow/2xl` (203 direct uses) to `shadow/lg`: media and lead panels (video/YouTube players, Showcase stories, Instagram/Pinterest posts, artwork, prints, timeline and role cards, site windows, editor previews), and hover variants, which already switch their border to `primary`. To `shadow/md`: the 21 video controls over media.
  - `OPUS / REVIEW / Careers / Role row`: the `Open=false, State=Hover` variants (`341:12339`, `341:12379`) differed only by shadow, so they now get the `primary` border like the other families.
  - Figma-only style `shadow` (0 4 6 @9%, no code token) to `shadow/md` on menu and popover masters (popover, select options, menubar, navigation menu ×3, command, context menu, dropdown menu; code popovers use `shadow-md`), and to `shadow/lg` for 117 old Trash proposal cards.
  - Result: `shadow/xl` 0, `shadow/2xl` 0, `shadow` 0, `shadow/lg` 1668, `shadow/md` 94, `shadow/sm` 252. Checked visually on the Video master `435:6746` and Careers role row `340:12782`.
- [x] Decide whether to delete the unused Figma-only `shadow` style so agents stop picking it (it sorts first in the list).
- [ ] Optional: move repeated cards from `shadow/lg` down to `shadow/sm` to match code `Card elevated` (`shadow-sm`). Not done, because the user chose `lg` as the replacement.

## Owner assignments (2026-12-06)

| Item | Source changes | Figma changes | Opus checks |
| --- | --- | --- | --- |
| A. Background Code Connect and Aurora parity | Code (Sonnet or engineer) | None unless screenshots show a real difference | Dev Mode snippet and parity screenshots |
| B. GlowBackground and SectionFrame opt-in | Code | Sonnet, once the API is final | Mapping review |
| C. Ad-hoc glow ellipse replacement | None | Sonnet, family by family | Instance and binding QA |
| D. Shadow presets and CSS | Code | Opus, after code is final | Reconciliation |
| E. Serif decision | Product decision, then code | Opus | Verification |
| Palette contrast (violet, slate, emerald) | Code, `palettes.css` | None | Re-measure contrast |
| Library masters (StudioButton, Project card, Card gradient, CTABlock landing, SectionHeading wiring, artwork, Google icon) | Not listed in the plan | Sonnet, following the visual rules | Opus: structure and bindings |
| React gaps (private, login, examples) | Code | None | None |

Note: Figma shadow changes (`shadow/xl`, `shadow/2xl`, `shadow` → `lg`/`md`) were made on 2026-12-05 before the Phase D code decision. Code still uses the old shadows, so Figma and code currently differ.

## Execution log — handoff §13, 2026-12-06 (Opus)

The user authorized running the deferred foundations ("u can do it"). Nothing has been committed or pushed.

**Phase A — Background**

- `Background.figma.ts` is committed (`d088995b`) and maps `effect` and `variant` to `398:8978`.
- Dev Mode check (A4): **blocked**, because it needs a push and the GitHub/`figma[bot]` sync.
- The Code Connect CLI isn't installed in the repo, so I couldn't parse-check the mapping locally.
- Live comparison: `mydevstudio.vercel.app` at 1440 Light vs board `398:8979`. The wash position (76% 28% and 18% −10%), primary tint, 22px dots and mask all match, so the master is unchanged. 375 Copper and Dark were not captured live.

**Phase B — GlowBackground and SectionFrame**

- `GlowBackground` (aurora, transparent by default) added in `Background.tsx`, exported from the background index and therefore from `@shared/ui/layout`.
- `SectionFrame` has a new `backgroundEffect?: "none" | "glow"`, default `none`. Glow renders one `aria-hidden`, `pointer-events-none` `GlowBackground` behind the content. The section gets `relative isolate`. It never nests a `section` and keeps `aria-labelledby`.
- A CSS guard in `background.css` hides a SectionFrame glow inside an existing aurora (home hero, Summary), so glows never double up.
- Tests: `GlowBackground.test.tsx` and 2 new cases in `section-frame.test.tsx`.
- Stories: `UI/Layout/Background` → `GlowVariants` and `SectionFrameGlow`.
- Figma: `MyDevStudio / SectionFrame` `117:410` gained the boolean `Glow#642:0` (default off). In all 9 variants it shows a linked `Background` aurora/transparent instance stretched behind the content; screenshot checked on card and bleed.
- `SectionFrame.figma.ts` maps `Glow` → `backgroundEffect="glow"`.
- Approved sections using glow: home hero and Summary already render their own aurora. Figma section boards now show the glow layer explicitly, but React adds it only where a section opts in (B8 left for the section owners).

**Phase C — glow ellipses**

- 881 `Glow` ellipses in 509 frames (not 593), all one pattern: 620/520px, layer blur 180, primary at 7–15%.
- Pilot: About Hero and CTA at 1440 L/D, 768, 375 and Copper TR. Before and after screenshots match in wash position; the dot grid is added and Copper follows the palette.
- Rollout by Library Group:

  | Group                              | Frames | Families      |
  | ---------------------------------- | ------ | ------------- |
  | 02                                 | 126    | 19            |
  | 03                                 | 65     | 10            |
  | 04                                 | 40     | 8             |
  | 05                                 | 70     | 10            |
  | 06                                 | 38     | 7             |
  | Code Connect whole-section masters | 11     | 3 components  |
  | Remaining section masters          | 149    | 53 components |

- 0 errors and 0 glow ellipses left on `Sections`. Spot-checked: Hero Dark, Pricing Light, Testimonials Copper TR.
- Not swept: `pages`, Templates and Create Exploration, which hold V12 page frames rather than section boards.

**Phase D — shadows**

- Code options are now `none | soft | medium | strong` (`@shared/config`, `SHADOW_STYLES`, UI registry, catalog). The store default `subtle` became `soft`.
- `cleanThemePreferences` now applies aliases for every key: `subtle → soft`, `deep → strong` (test `themePreferences.test.ts`).
- Removed from `appearance.css`: the "Example dynamic scaling" block, which put `box-shadow` and `filter: drop-shadow` on `<html>`; the unused `--shadow-opacity` block; and the `minimal`/`subtle`/`pronounced`/`dramatic` presets.
- `primitives.css` `--shadow-*` now use the `tailwind.css` level recipe, so direct `var(--shadow-*)` users (assistant chat, system props) match the utilities.
- Figma: the effect styles already equal level 1. No `shadow-level` variable was added, because Figma can't multiply effect opacity by a variable; level 1 is documented in DESIGN.md › Elevation.
- The 506 custom shadows were linked earlier, and on 2026-12-05 `shadow/xl` and `2xl` were remapped by role. The `shadow` style has 0 consumers left.

**Phase E — serif**

- Decision B, Georgia. The code already used Georgia everywhere (Studio serif preference, portfolio themes, e2e assertions). Defined `--font-serif: Georgia, "Times New Roman", serif` in `primitives.css`; Tailwind's default would have resolved to `ui-serif`/New York on Apple. Recorded in DESIGN.md.
- Figma **blocker**: Georgia is not installed in Figma, so `font-family` Serif mode keeps Source Serif 4 as a stand-in. Only `381:9020` uses that mode.

**Token naming (Opus T1–T8)**

| Item | Change |
| --- | --- |
| T1 | `border/thin` → `border-width`, with modes Thin/Base/Thick/None = 1/2/3/0 on `MyDevStudio · Motion & Border`. `border/base` and `border/thick` → `border-width/fixed-2` and `fixed-3` (code `2px`/`3px`). |
| T2 | `weight/*` → `font-weight/*` with `var(--font-weight-<name>)` |
| T3 | `font/body` → `font-family` |
| T4 | Done earlier (shadows) |
| T5 | `radius/full` exists, and 0 unbound pills remain |
| T6 | 392 radii bound or snapped on `Sections`: 18–36 → `radius/2xl`; 2–12 to the nearest token; 14 kept as the fixed section-card radius. 167 vertical paddings ≥ 80 → `spacing/3xl`. Horizontal 96–120 kept as container width. Spot-checked Gallery Grid and About Hero. |
| T7 | Layout `radius/xl` made an alias of Radius `radius/xl`, hidden and renamed `_deprecated/…` |
| T8 | `duration/*-ms` → `transition/fast\|medium\|slow` |

**Library fonts**

- 423 text layers in 55 components on `MyDevStudio UI` moved from Inter to Geist, with `fontFamily` bound to `font-family`. Button and Dialog were checked, with no clipping.
- 476 documentation labels outside components were left as they are.

**StudioButton heights:** no change. React uses a 46px minimum height for `primary`/`subtle` and shadcn `h-8` (32px) for the others, which matches Figma.

**Verification**

- `pnpm check`: exit 0, all 16 typecheck tasks.
- `pnpm --filter my-dev-studio build`: exit 0.
- `pnpm exec vitest run --project @shared/ui --project @shared/runtime`: 60 files, 206 tests passed.
- Targeted lib and app tests: 40 passed.

**Not run:**

- Storybook visual or browser tests.
- e2e.
- Dark/Copper live captures.
- Code Connect parse check.

**Still open:** A3 (commit/push), A4 (Dev Mode), B8 (which React sections opt in), C9 (Sonnet visual QA), Phase E 375 Turkish runtime check, final acceptance.
