# MyDevStudio shared UI plan for the December Figma release

> Archived on 20 December 2026. Open items reflect the status at the time of archiving.

**Goal** — Make Winter and Royal Indigo available to MyDevStudio through `@mydevstudio/ui` in both modes. Keep working components intact. Give Yusuf one report showing where code serves users better, where the design and code have diverged, and what needs a decision.

**Status** — Shared foundations implemented locally on 20 December 2026. Yusuf approved the latest live Figma values as the implementation baseline. Historical variable evidence is incomplete. Component approval and rollout remain open. No publication is authorized.

**Starting point** — Work from the `devhub-showcase` root. Planning used local `main` at `560d2902`. Refresh the baseline with `pwd`, `git rev-parse --show-toplevel`, `git rev-parse HEAD` and `git status --short`. Preserve existing changes. Use Node 26.13.1 and pnpm 12.26.0 unless the checkout pins newer versions.

## Instructions for Codex

When asked to implement, read [AGENTS.md](../../AGENTS.md), any scoped instructions and the [Figma UI handoff](../../DESIGN.md#figma-ui-handoff). Follow [Design Director](../skills/design-director/SKILL.md) for [published releases](../skills/design-director/workflows/figma.md#published-releases), [variable dependencies](../skills/design-director/workflows/variable-migration.md#trace-dependencies) and [design and code review](../skills/design-director/workflows/design-code-review.md). Complete the [UI workflow](../skills/repo-ui/SKILL.md) and [Storybook prerequisites](../../AGENTS.md#storybook) before visual edits.

| Area | Work permitted for the implementation session |
| --- | --- |
| [Design Library](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1174-1041) → `public-packages/ui` | Read Figma. Change confirmed shared CSS tokens, interface theme options and presets, and focused foundation tests. Record verified support in [DESIGN.md](../../DESIGN.md#shared-interface-themes-in-figma) and this plan. If the picker gains visible choices, update the [manual theme checks](../../docs/testing/manual-testing.md#ui-interaction-and-theme-review), contents and index. |
| React components and their consumers | Read the exported implementation, component CSS, stories, tests and mapped variants. Inspect the running UI. Report all component differences. Leave those files unchanged, even for an obvious improvement. |
| Other surfaces | Keep Figma read-only, including mode assignments, bindings and prototypes. Leave the migration register, Code Connect, generated files, app persistence, PageForge, Mezatonline and tickets untouched. No staging, commits, pushes, deployment or publication. |

Use one writer for shared tokens and theme models. In parallel, a read-only reviewer can trace affected masters and a second can collect Storybook baselines. Both use the same release IDs, Git revision and fixtures. Finish capturing existing behavior before the writer starts implementation. The writer merges findings by master ID and checks for concurrent edits.

## 1. Pin the release and identify affected families

Target the **20 December 2026** publication and the immediately preceding **Components published** version. Use the [release comparison guide](../../public-packages/devtools/README.md#figma-release-comparison). Keep credentials and snapshots outside Git. Online reads require `FIGMA_ACCESS_TOKEN` with `file_content:read`. Automatic history selection also needs `file_versions:read`.

Set `FROM` and `TO` to the verified older and newer version IDs as strings, or use their version links. When known, pass both on the first run. If unknown, use `pnpm --silent figma:diff --node 1174:1041 --json` only to discover candidates. Confirm dates and labels in history before accepting that pair.

```sh
pnpm --silent figma:diff --from "$FROM" --to "$TO" --node 1174:1041 --json
```

1. Verify the file key, both versions, timestamps and root `1174:1041` against the [Design Library](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1174-1041). Save the links and reuse the exact pair. For offline comparison, use two full-depth REST file-nodes JSON paths with matching roots, `geometry=paths` and string version fields.
2. **Check variables even if zero masters changed.** Compare separately captured values, aliases, modes and styles for the same pair. A snapshot can include drafts and omit variable-only changes. Record the component comparison and variable comparison independently. An unavailable comparison is **Not verified**. Leave its count unknown.
3. Group additions, removals, binding changes and visual changes by canonical master or set ID and key. Verify its page and variant. For a missing ID, compare the parent page and trace moves, replacements and existing callers. Separate directly changed masters from additional token consumers, including those with unchanged layers. Exclude canvas moves, QA specimens and archives from active totals.
4. Run `pnpm --silent lookup "<master-id>" --package @mydevstudio/ui --limit 3` for each family. Treat the [completed register](../../public-packages/ui/docs/figma/ui-migration-register.csv) as a read-only ownership index. Cross-check [public exports](../../public-packages/ui/package.json), actual renderer, story, tests and a real consumer. Record missing mappings.

**Pass condition** — Both releases and their variable evidence are pinned. Each affected family has an owner or a named gap. If the pair or its variable evidence cannot be verified, leave P1.1 open. Continue independent inspection, baseline capture and tests. Defer changes whose release intent cannot be confirmed. Current values alone cannot establish what shipped.

## 2. Establish the baseline and reproduce the gaps

The live [Foundations](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3144-3723) check on 20 December found 34 collections, 927 variables and 18 selectable interface themes. The [runtime options](../../public-packages/ui/src/theme/model/appearance.ts) contained 16. The planning scan found no declarations for the 40 supplemental WEB names. Recount against the current checkout, including computed names, aliases and fallbacks.

- Trace **Theme → More → Theme / More → Winter or Royal Indigo**, **Mode → Light or Dark** and **Brand → Default**. Use existing Figma examples and read-only alias resolution. Keep hidden Brand helpers private and compare the public `controls/ring` binding.
- For each of the 59 roles, record the collection, ID, key, type, scope, publication status, alias chain per mode and effective RGBA. Trace WEB syntax and fallback through the loaded CSS declaration to the computed value. Flag cycles, missing targets and values supplied only by a fallback.
- Count direct bindings and indirect dependencies separately. Check styles, gradients, hidden children, nested overrides and prototype actions. Separate active, QA, archived and external usage. Record exclusions and truncated reads. Use `resolveForConsumer` on existing examples where possible. Record unavailable evidence as **Not verified**. Never merge roles based on color alone.
- Start `pnpm storybook`. Capture existing themes, both modes, resolved RGBA values and visible states before writing. Retain the same fixture, font readiness, crop, viewport, density, device scale and state for the after capture. Record missing new options explicitly. An existing theme rendered as fallback cannot serve as a new theme’s baseline.
- For confirmed gaps, add a failing shared test in `public-packages/ui/src/styles/tokens/interface-themes.test.ts` for the two missing choices, complete preset coverage and distinct role values. Test the public model and loaded CSS contract. Use a real browser for the cascade and computed colors. The existing [palette contrast test](../../public-packages/ui/src/styles/tokens/palette-contrast.test.ts) alone does not cover these interface palettes.
- Run the targeted tests in the verification table. Record the specific failures before implementation. If the checkout already implements a role, prove it with a passing check and leave it alone.

**Pass condition** — There is a reproducible gap or a verified match for each proposed implementation change. Keep pre-existing failures separate from regressions.

## 3. Implement shared foundations only

| Owner in `public-packages/ui/src` | Smallest change and acceptance |
| --- | --- |
| [theme/model/appearance.ts](../../public-packages/ui/src/theme/model/appearance.ts) | Add `winter` and `royal-indigo` once to `appearanceOptions.theme`. Preserve the legacy `themeOptions.theme` picker, current order, default choice and unrelated preference keys. |
| [theme/model/appearance-presets.ts](../../public-packages/ui/src/theme/model/appearance-presets.ts) | Supply both entries in `interfaceThemePresets`. Use confirmed non-color defaults. If only colors are specified, inherit the existing Platform non-color defaults provisionally and flag that assumption. Keep mode and brand independently selectable. |
| [styles/tokens/color/interface.css](../../public-packages/ui/src/styles/tokens/color/interface.css) | Add palette values for both modes. Include the themes in the scoped selector group. Place role exceptions after shared defaults and check actual cascade order. Preserve existing behavior for every other theme. |
| [styles/tokens/index.css](../../public-packages/ui/src/styles/tokens/index.css) | Change only if a separate shared token module is necessary. Confirm it loads through the public foundation stylesheet. Keep component-local selectors out of the token files. |
| [styles/tokens](../../public-packages/ui/src/styles/tokens) | For each supplemental role, trace its WEB expression, exact value, opacity and consumers. Reuse an alias if its meaning and resolution match. Define genuinely missing public properties at the narrowest shared scope. Record unused, questionable or conflicting mappings separately. |

Protect these cases during implementation.

- Apply theme defaults for primary, primary foreground and ring only when the brand is absent, following `:where(:not([data-brand]))`. Compare **Default → Violet or Copper → Default** using matching Figma examples and browser states. A brand override must preserve the theme’s surfaces. Test `data-brand="indigo"` separately in React for compatibility. The inspected Figma Brand collection has no Indigo choice. Royal Indigo is a theme.
- Check inherited defaults, a nested override, its removal, the portal and an unaffected sibling. Compare foregrounds and surfaces after reset. Keep `data-accent` and `data-portfolio-theme` independent.
- For Royal Indigo, popover and card differ, secondary and muted differ, and ring and primary differ. Light primary foreground is white even though the card is warm white. Dark destructive foreground is `#291419`. Winter Dark accent foreground is `#E4C89A`. Give these values explicit tests.
- Preserve named status roles such as `--status-success` separately from general-purpose `--success`. Resolve the WEB fallback syntax before deciding whether a new declaration is necessary. Check both RGBA and composited output for translucent scrims. Avoid leaking scoped properties into an existing nested theme.
- Check the [cleanup mappings](../../DESIGN.md#shared-interface-themes-in-figma). Preserve `--accent` for the accent and gradient end binding. Keep density and radius independent. Leave existing picker IDs, CSS names and transitions compatible. The legacy emphasized curve uses `cubic-bezier(0.4, 0, 0.6, 1)`. Confirm its consumers before assigning any CSS easing. Never recreate retired Figma aliases in CSS by name.
- Keep generated `theme/model/portfolio-themes.ts`, `theme/model/preferences.ts` and `styles/tokens/color/portfolio.css` untouched. If a persistence check needs another package or generated changes, report the dependency and keep app rollout open.

**Pass condition** — Each of the 236 reference cells is classified as matched, intentionally deferred with a reason, or blocked. Require measured matches for all 76 core cells before accepting both themes. Any unsafe pairing stays open and prevents sign-off on its affected use. No unrelated or legacy behavior changes.

## 4. Review one family, then the affected library

Start with [Card](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=117-474) containing a [Button](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=118-1103). Exercise a real customized consumer, a sibling outside the override and reset. Use [Background / Effect](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=738-8159) for gradients and reduced motion. All three live sets belong to the Design Library. Verify their identity against the pinned pair.

[Appearance Dialog](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1535-7142) belongs to [Editors & Customizers](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20899). Inspect it as a **read-only cross-page consumer** for picker and portal behavior. Exclude it from the Design Library master count. Choosing a pilot never establishes that it changed in this release.

| Fixture | What to compare |
| --- | --- |
| [Theme Scope](../../public-packages/ui/src/theme/theme-scope/ThemeScope.stories.tsx) · InterfaceThemes and IndependentPreviews | Confirm all options render, measure each role on the matching scope, then verify adjacent and nested scopes. The existing story checks unique color triples, which cannot prove full parity. |
| [Card](../../public-packages/ui/src/cards/card/Card.stories.tsx) · NarrowThemes and [Button](../../public-packages/ui/src/actions/button/Button.stories.tsx) · Keyboard | Check hierarchy, readable foregrounds, focus visibility, target size, loading and disabled states where supported, wrapping and clipped shadows. |
| [Appearance Dialog](../../public-packages/ui/src/theme/appearance/AppearanceDialog.stories.tsx) · WideLight and CompactDark | Check visible option names, selection, dismissal, focus return and the portal's effective colors. Verify the [label formatter](../../public-packages/ui/src/theme/appearance/styles.ts) for “Royal Indigo”. Report any casing issue without editing it. |

Compare approved design, pre-change code and post-token code with matching content. Use 375 × 812, 768 × 1024 and 1440 × 900 viewports plus the actual constrained parent width. Exercise both themes and modes, long Turkish labels, 200% zoom, keyboard, touch, pointer and relevant hover, pressed, error or empty states. Check nested actions under overlays, focus return and contrast with decoration disabled. Verify full and reduced motion in the running UI. Use existing story controls or a temporary fixture outside Git. Follow the [visual checks](../skills/design-director/references/visual-quality.md) and [parity checks](../skills/design-director/references/parity.md).

If the pilot regresses, halt expansion and isolate the shared cause. Once it passes, review affected families in dependency order. Start with Foundations, Typography, Icons and Effects & Motion, then Actions and Forms, then Cards, Overlays, Feedback, Layout, Navigation, Display & Media and Collections. Use [the current page](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1174-1041) for ownership. Include a consumer whenever a shared dependency changes. Do not redesign any family.

**Pass condition** — The pilot, customized consumer, sibling and reset pass before expansion. Existing themes retain their baseline behavior. New themes match approved references in the tested states. Repeat the [same measurements](../../DESIGN.md#batch-report) on the same IDs and layers and report missing states.

## 5. Deliver the component difference report

Return `mydevstudio-ui-parity-report.md` outside the repository. Open with release links, revision, checked roots and separate totals for changed masters, additional token consumers, reviewed families, missing owners and blocked checks. Use [one result per family](../skills/design-director/references/figma-review.md#report-one-result-per-family). Count a shared cause once and link all affected families. Include verified matches in coverage. Lead with **Code is better** and **Substantial divergence**. Both labels can refer to the same finding.

| Finding | Required evidence | Recommendation |
| --- | --- | --- |
| **Code is better** | Same content, theme, state and width demonstrate a concrete benefit such as a visible focus ring, clearer action hierarchy, legible error text, preserved input or usable narrow layout. Show the actual comparison and user impact. | Keep the implementation. Propose the smallest Figma update that preserves the benefit. |
| **Substantial divergence** | Show changed slots, hierarchy, variants, API, interaction, responsive behavior or state coverage. Separate publication changes from older drift and explain which consumers depend on the difference. | Preserve the component and request a design or API decision. Recommend a direction and a recheck. |
| **Shared token difference** | Show the alias path, computed style, affected scope and before/after result. | Identify the shared owner. Separate fixed tokens from remaining component work. |
| **Matched or unverified** | Link matched captures or name the missing release, fixture, state or consumer evidence. | Keep verified matches. Leave unverified work open. |

For each family, separate the following evidence. Use **Not verified** for missing proof and **N/A** with a reason for irrelevant checks. A valid binding alone cannot establish visual quality.

| Field | Record |
| --- | --- |
| Identity and scope | Date, owner, canonical key, master and variant links, version IDs, layer IDs, checked consumers and exclusions. Distinguish variants inspected structurally from those actually rendered. |
| Visual decision | **Keep**, **Improve** or **Blocked** with a visible reason. Rank defects as Blocker, Major or Minor by user impact. Identify the approved reference and matched captures, theme, mode, brand, width and state. |
| Native Figma structure | Master ownership, variant coverage, aliases, overrides, geometry, masks, effects, clipping and saved prototype destinations. Separate playback evidence from configured interactions. |
| Runtime | Public import, props, source paths, Storybook URL and real caller. Compare expected and observed behavior, measurements, before and after renders, reproducible steps and accessibility results. |
| Code Connect | Record existing mapping evidence separately from runtime. Distinguish local inspection, parse, authenticated dry run, remote association and inspected Dev Mode output. No mapping changes or publication. |
| Decision | Recommended owner, smallest next action, exact recheck and any missing evidence. Distinguish applied shared changes from all proposed component work. |

### Checks raised by the current token values

- **Royal Indigo Light footer** — `#191333` text on `#100C1C` gives about **1.08:1** and `#625A71` subtle text gives **2.95:1** using sRGB relative luminance. These are direct token-pair calculations. Verify the actual layer, inherited mode, overlays and computed styles before calling this a visible defect. If the pairing is real, flag the affected usage as blocked and recommend a readable foreground or corrected binding. Do not silently substitute a color.
- **Royal Indigo Dark selection and background** — The selection surface resolves to Winter’s `#092F29`. The selection outline, accent tint, grain base and secondary mesh also match Winter Dark. Check deliberate reuse against the published design and a real consumer. Do not change colors solely because another theme uses them.
- **Evidence limits** — The live check visited 309 distinct variable IDs while resolving the 59 roles. Consumer counts require a separate scan. Verify direct usage, public ring resolution and publication status independently.

### Report handoff

End with a short list of decisions for Yusuf, ordered by user impact. Link directly to the affected Figma family and the corresponding story. State explicitly if the evidence supports no changes. Keep unreviewed work separate from verified matches. If all differences are in shared tokens, say so and leave component recommendations empty.

## Verification

Run from the repository root unless specified. For each completed task record the check, environment, revision, observed result and evidence link. Separate local, CI, hosted and provider results. Leave blocked or unrun tasks unchecked and state the reason and next check.

| Check | Command or procedure | Implementation result |
| --- | --- | --- |
| Release and ownership | Pin both versions and compare the scoped masters and independently captured variables. Reconcile family totals and unregistered changes. | 20 Dec 2026 · [05:07:51 UTC](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/devhub-showcase?version-id=2434856679970465643&node-id=1174-1041) → [06:23:05 UTC](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/devhub-showcase?version-id=2434867147904450319&node-id=1174-1041). 27 modified master records. Variable history blocked. |
| Current Figma reference | Compare the four theme and mode combinations at Brand Default. Validate page and pilot identities. | Read-only live recheck matched 59 WEB expressions, all 236 values and 295 consumer resolutions across five existing examples. All four pilot sets kept their keys and variant IDs. |
| Focused token and model tests | `pnpm exec vitest run --project @mydevstudio/ui public-packages/ui/src/styles/tokens public-packages/ui/src/motion/effect-tokens.test.ts public-packages/ui/src/styles/foundation.test.ts public-packages/ui/src/theme/theme-scope/ThemeScope.test.tsx public-packages/ui/src/theme/appearance/AppearanceOptions.test.tsx` | Three expected failures before implementation. 73/73 passed afterward in 8 files. |
| Model and portfolio compatibility | `pnpm --silent sync-ui-models --check` and `pnpm --filter @mydevstudio/ui generate:portfolio-tokens --check` | Both checks passed with no generation. |
| Effects and types | `pnpm check:ui-effects` and `pnpm --filter @mydevstudio/ui typecheck` | Both passed. 226 components, no unlisted gaps against the 16 December effect baseline. |
| Browser | With Storybook on port 6006, run `pnpm test:storybook public-packages/ui/src/theme/theme-scope/ThemeScope.stories.tsx public-packages/ui/src/theme/appearance/AppearanceDialog.stories.tsx public-packages/ui/src/actions/button/Button.stories.tsx public-packages/ui/src/cards/card/Card.stories.tsx`. From `apps/storybook-app`, run `npx storybook tools test run <story-files>` with the affected paths relative to that workspace. | Both commands passed 72/72. Storybook CLI reported no automated accessibility violations. Manual keyboard probes still found missing focus indicators. |
| Regression and build | Run `node public-packages/ui/tools/compare-design-library.mjs 6006` for the December 12 Platform Light geometry baseline only. Run `pnpm --filter storybook-app build-storybook:ui`. Verify new theme colors separately in the browser. | The UI build passed. Both initial builds matched 138/149. The [20 December fixture correction](../../public-packages/ui/tools/design-library.md#match-the-story-to-the-reference) matched 149/149 with the original references and tolerances. |
| Color and compatibility | Compare normalized computed RGBA against all four columns below, including alpha. Check the original 16 themes in both modes against their pre-change baseline, explicit brand, brand reset, density, radius, inherited and portal values. Measure actual contrast over the effective surface. | Chromium 160 matched 76 core and 160 additional cells. All 32 prior samples retained their values and size. Violet, Copper, Indigo, inheritance, reset and portal checks ran. See remaining risks below. |
| Repository | Run `pnpm check:quick`, `pnpm check:docs`, `pnpm check:links`, `pnpm verify`, `git diff --check`, `git diff --name-only` and `git status --short`. Compare with the starting worktree, including pre-existing staged and untracked files. Confirm the session changed only the permitted sources, tests and documentation. | All listed repository checks passed. Corrected the checklist table format before rerunning verification. Turbo reused cached types and tests. The index changed concurrently. Compared against the original inventory and left those changes alone. |

## Risk and rollback

The main risks are inherited palette leaks, inaccessible pairings and accidental changes to existing saved choices. Stop the affected rollout on a regression. Revert only this session’s failing token, preset and registration changes together, leave concurrent edits intact and rerun the same consumer checks. Keep the report and evidence of the failure. Defer persistence changes, product adoption, component changes and any publication to separate decisions.

## Reference values for implementation

The tables below were resolved from the live Figma variables on 20 December 2026 with Brand set to Default. Yusuf approved these rechecked live values for the local implementation. The tables do not establish which changes shipped. Values use sRGB `#RRGGBB` or `#RRGGBBAA`. Keep the WEB fallback as reference for consumers. A CSS declaration assigning a property to its own `var()` expression creates a cycle.

### Core interface roles

| Mode role | Figma WEB expression | Winter Light | Winter Dark | Royal Indigo Light | Royal Indigo Dark |
| --- | --- | --- | --- | --- | --- |
| `background` | `var(--background)` | `#FBF9F4` | `#092F29` | `#FAF8F5` | `#151023` |
| `foreground` | `var(--foreground)` | `#103D34` | `#FBF9F4` | `#191333` | `#F7F2FF` |
| `card` | `var(--card)` | `#FFFFFF` | `#103D34` | `#FFFDFA` | `#1E182E` |
| `card-foreground` | `var(--card-foreground)` | `#103D34` | `#FBF9F4` | `#191333` | `#F7F2FF` |
| `muted` | `var(--muted)` | `#F6EDDF` | `#1C473D` | `#F2EDF7` | `#2B223A` |
| `muted-foreground` | `var(--muted-foreground)` | `#58665F` | `#C8D7CE` | `#625A71` | `#C0B6D3` |
| `border` | `var(--border)` | `#D8D8CB` | `#466359` | `#E5DFE8` | `#3A314C` |
| `primary` | `var(--primary)` | `#103D34` | `#E4C89A` | `#6336DD` | `#B09AF7` |
| `primary-foreground` | `var(--primary-foreground)` | `#FFFFFF` | `#092F29` | `#FFFFFF` | `#151023` |
| `destructive` | `var(--destructive)` | `#792C3A` | `#FFB2B7` | `#9A2620` | `#FFABA3` |
| `destructive-foreground` | `var(--destructive-foreground)` | `#FFFFFF` | `#092F29` | `#FFFFFF` | `#291419` |
| `controls/input` | `var(--input)` | `#758377` | `#91AB9C` | `#82788E` | `#8D819D` |
| `controls/accent` | `var(--accent)` | `#F1EBDD` | `#304F42` | `#EBE2FB` | `#3D2B56` |
| `controls/accent-foreground` | `var(--accent-foreground)` | `#103D34` | `#E4C89A` | `#3A217C` | `#F1E6FF` |
| `controls/popover` | `var(--popover)` | `#FFFFFF` | `#103D34` | `#FFFAFF` | `#281F3B` |
| `controls/popover-foreground` | `var(--popover-foreground)` | `#103D34` | `#FBF9F4` | `#191333` | `#F7F2FF` |
| `controls/ring` | `var(--ring)` | `#103D34` | `#E4C89A` | `#6B47D1` | `#BBA3FD` |
| `secondary` | `var(--secondary)` | `#F6EDDF` | `#1C473D` | `#F1EBFC` | `#322348` |
| `secondary-foreground` | `var(--secondary-foreground)` | `#103D34` | `#FBF9F4` | `#191333` | `#F7F2FF` |

### Additional shared roles

| Mode role | Figma WEB expression | Winter Light | Winter Dark | Royal Indigo Light | Royal Indigo Dark |
| --- | --- | --- | --- | --- | --- |
| `brand-accent` | `var(--brand-accent)` | `#792C3A` | `#792C3A` | `#5530B9` | `#D5C5FF` |
| `components/action/highlight` | `var(--action-highlight, var(--brand-accent))` | `#103D34` | `#103D34` | `#5530B9` | `#D5C5FF` |
| `components/action/shade` | `var(--action-shade, var(--primary))` | `#092F29` | `#092F29` | `#6336DD` | `#B09AF7` |
| `components/card/media-start` | `var(--card-media-start, var(--card-muted-start))` | `#F0F3EF` | `#F0F3EF` | `#F1EBFC` | `#322348` |
| `components/card/media-end` | `var(--card-media-end, var(--card-gradient-end))` | `#D8D8CB` | `#D8D8CB` | `#6336DD` | `#B09AF7` |
| `brand-highlight` | `var(--brand-highlight)` | `#E4C89A` | `#E4C89A` | `#5530B9` | `#D5C5FF` |
| `components/hero/surface` | `var(--hero-surface, var(--muted))` | `#F6EDDF` | `#F6EDDF` | `#F6F3F8` | `#211833` |
| `components/hero/scrim-strong` | `var(--hero-scrim-strong, var(--muted))` | `#F6EDDFF7` | `#F6EDDFF7` | `#211833F7` | `#211833F7` |
| `components/hero/scrim-soft` | `var(--hero-scrim-soft, var(--muted))` | `#F6EDDFC7` | `#F6EDDFC7` | `#211833C7` | `#211833C7` |
| `components/hero/scrim-clear` | `var(--hero-scrim-clear, var(--muted))` | `#F6EDDF00` | `#F6EDDF00` | `#21183300` | `#21183300` |
| `components/feature/first` | `var(--feature-first, var(--secondary))` | `#103D34` | `#103D34` | `#F1EBFC` | `#322348` |
| `components/feature/second` | `var(--feature-second, var(--secondary))` | `#792C3A` | `#792C3A` | `#432041` | `#432041` |
| `components/feature/first-clear` | `var(--feature-first-clear, var(--secondary))` | `#103D3400` | `#103D3400` | `#32234800` | `#32234800` |
| `components/feature/second-clear` | `var(--feature-second-clear, var(--secondary))` | `#792C3A00` | `#792C3A00` | `#43204100` | `#43204100` |
| `components/media/on-image` | `var(--media-on-image, var(--primary-foreground))` | `#FFFFFF` | `#FFFFFF` | `#191333` | `#F7F2FF` |
| `components/media/scrim` | `var(--media-scrim, var(--overlay))` | `#092F29DE` | `#092F29DE` | `#110B22ED` | `#110B22ED` |
| `components/media/scrim-soft` | `var(--media-scrim-soft, var(--overlay))` | `#092F2914` | `#092F2914` | `#110B2226` | `#110B2226` |
| `components/media/scrim-clear` | `var(--media-scrim-clear, var(--overlay))` | `#092F2900` | `#092F2900` | `#110B2200` | `#110B2200` |
| `components/callout/border` | `var(--callout-border, var(--border))` | `#E4C89A` | `#E4C89A` | `#E5DFE8` | `#3A314C` |
| `components/callout/glow` | `var(--callout-glow, var(--primary))` | `#103D341C` | `#103D341C` | `#9657D852` | `#9657D852` |
| `components/footer/surface` | `var(--footer-surface, var(--background))` | `#092F29` | `#092F29` | `#100C1C` | `#100C1C` |
| `components/footer/text` | `var(--footer-text, var(--foreground))` | `#FBF9F4` | `#FBF9F4` | `#191333` | `#F7F2FF` |
| `components/footer/subtle` | `var(--footer-subtle, var(--muted-foreground))` | `#C8D7CE` | `#C8D7CE` | `#625A71` | `#C0B6D3` |
| `components/footer/border` | `var(--footer-border, var(--border))` | `#466359` | `#466359` | `#E5DFE8` | `#3A314C` |
| `components/feedback/warning-surface` | `var(--feedback-warning-surface, var(--warning-background))` | `#F6EDDF` | `#F6EDDF` | `#F9F0D7` | `#32271A` |
| `components/feedback/error-surface` | `var(--feedback-error-surface, var(--destructive))` | `#F8EBE6` | `#F8EBE6` | `#FFF2F1` | `#F8EBE6` |
| `components/form/field-fill` | `var(--form-field-fill, var(--input))` | `#FFFFFF` | `#FFFFFF` | `#FFFDFA` | `#372F43` |
| `components/media/backdrop-warm` | `var(--media-backdrop-warm, var(--card))` | `#F1EBDD` | `#F1EBDD` | `#F1EBDD` | `#F1EBDD` |
| `components/media/backdrop-cool` | `var(--media-backdrop-cool, var(--card))` | `#E2E9E7` | `#E2E9E7` | `#E2E9E7` | `#E2E9E7` |
| `components/media/backdrop-neutral` | `var(--media-backdrop-neutral, var(--card))` | `#EEE8DE` | `#EEE8DE` | `#EEE8DE` | `#EEE8DE` |
| `components/media/backdrop-blush` | `var(--media-backdrop-blush, var(--card))` | `#EFE2DD` | `#EFE2DD` | `#EFE2DD` | `#EFE2DD` |
| `components/background/accent-tint` | `var(--background-accent-tint, var(--accent))` | `#F1EBDD` | `#304F42` | `#EBE2FB` | `#304F42` |
| `components/background/grain-base` | `var(--background-grain-base, var(--card))` | `#FFFFFF` | `#103D34` | `#FFFDFA` | `#103D34` |
| `components/background/secondary-mesh` | `var(--background-secondary-mesh, var(--secondary))` | `#F6EDDF` | `#1C473D` | `#F1EBFC` | `#1C473D` |
| `components/selection/box-surface` | `var(--selection-box-surface, var(--background))` | `#FBF9F4` | `#092F29` | `#FAF8F5` | `#092F29` |
| `components/selection/box-outline` | `var(--selection-box-outline, var(--muted-foreground))` | `#58665F` | `#C8D7CE` | `#625A71` | `#C8D7CE` |
| `status/success` | `var(--status-success, var(--success))` | `#009966` | `#00D492` | `#009966` | `#00D492` |
| `status/error` | `var(--status-error, var(--destructive))` | `#E7000B` | `#FF6467` | `#E7000B` | `#FF6467` |
| `status/info` | `var(--status-info, var(--info))` | `#0084D1` | `#00BCFF` | `#0084D1` | `#00BCFF` |
| `status/neutral` | `var(--status-neutral, var(--muted-foreground))` | `#45556C` | `#90A1B9` | `#45556C` | `#90A1B9` |

## Execution checklist

- [ ] **P1.1** Pin the 20 December pair and verify the master comparison and separate variable evidence for both versions.
- [x] **P1.2** Confirm master ownership, map exports and separate direct changes, indirect consumers and gaps.
- [x] **P2.1** Capture the alias chains, WEB fallbacks, bindings, overrides and existing theme and component baselines.
- [x] **P2.2** Record failing shared tests or verified matches for the proposed changes.
- [x] **P3.1** Register both interface options and presets with the existing default and legacy picker preserved.
- [x] **P3.2** Match all 76 core cells in the browser. Check Violet or Copper and reset, plus React-only Indigo compatibility.
- [x] **P3.3** Resolve or document all 160 supplemental cells, including footer contrast and the dark selection surface.
- [x] **P4.1** Verify Card with a customized consumer, unaffected sibling and reset. Check keyboard, touch and reduced motion.
- [ ] **P4.2** Compare affected families, verify Appearance Dialog separately and recheck all existing themes in both modes.
- [x] **P5.1** Deliver the two priority finding groups with separate visual, native, runtime and mapping evidence. Count each shared cause once.
- [x] **P5.2** Verify the UI Storybook build, record check results, align the guides with observed support and confirm the final file scope.

## Completion evidence

| Task | Verified evidence |
| --- | --- |
| P1.1 | **Blocked in part.** At `560d29026` on macOS, Figma history showed consecutive **Components published** versions `2434856679970465643` and `2434867147904450319`. The pinned CLI comparison of `1174:1041` found 1,059 records each, 27 modified and 248 changed layers. The versioned node reads confirmed both dates. There is no pair of variable collection and style value exports. REST returned 403 for published variables. Obtain both exports to measure that delta. |
| P1.2 | All 27 IDs resolved in the [register](../../public-packages/ui/docs/figma/ui-migration-register.csv). 25 active implementations or compositions, one legacy reference and one blocked LoginScreen mapping. The 18 binding records covered 73 accent and 60 status substitutions. Nine others were geometry-only. The report separates 132 additional static candidates from released edits. |
| P2.1 | [Foundations](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/devhub-showcase?node-id=3144-3723) and five existing examples resolved through 309 IDs. Counted role references in 31 selected trees per release, including hidden layers, instance paths, styles, gradients and actions. External and file-wide usage **Not verified**. Captured original 16 themes in two modes and the home Card pair before edits. |
| P2.2 | [Foundation tests](../../public-packages/ui/src/styles/tokens/interface-themes.test.ts) initially saw Fitness and Editorial last, rejected Winter and returned a white popover. 70 existing tests passed. All 73 now pass. |
| P3.1 | [Options](../../public-packages/ui/src/theme/model/appearance.ts) append both keys. The [presets](../../public-packages/ui/src/theme/model/appearance-presets.ts) provisionally inherit Platform non-color defaults. The default and legacy picker remain unchanged. |
| P3.2 | [ThemeScope](http://localhost:6006/?path=/story/ui-theme-theme-scope--interface-themes) matched 76/76 core colors. Brand changes affected only primary, its foreground and ring. Verified root, nested Paper, unmodified sibling, reset, spacing, radius and Indigo separately. |
| P3.3 | All 160 [additional role](../../public-packages/ui/src/styles/tokens/color/interface-roles.css) values matched. Tested alpha over black, white and card surfaces. Royal Indigo Light media text on its full scrim measured 1.08–1.09:1. Winter Dark foreground on the field fill measured 1.05:1. Hold these pairings until verified on consumers. Keep dedicated Royal Indigo Light footer pairing blocked at 1.08:1. The actual Footer uses the readable page palette. Keep the five Winter-like Royal Indigo Dark values pending design review. No feedback component was switched to the new status variables. |
| P4.1 | [Home Card pilot](http://localhost:6006/?path=/story/ui-platform-home-section-home-sections--theme-and-library) passed 12 combinations of theme, mode and width. Enter, touch, pointer, sibling and reset checks passed. Reduced motion stopped the transition. [Keyboard Button](http://localhost:6006/?path=/story/ui-actions-button--keyboard) has no visible outline even in Platform Light. Component fix deferred. |
| P4.2 | **Partial.** Inspected 27 changed records and [Appearance Dialog](http://localhost:6006/?path=/story/ui-editors-appearance-appearance-dialog--compact-dark) separately. All 32 existing previews matched. Native Chromium 200% zoom fit both dialog layouts. All 57 prototype destinations resolved in both versions. The [candidate login story](http://localhost:6006/?path=/story/ui-forms-site-login-sign-in-page--default) worked, but its direct mapping remains open. Complete matched renders, prototype playback and unsampled states are unverified. |
| P5.1 | Delivered `mydevstudio-ui-parity-report.md` outside Git with `parity-evidence/decisions.md` for all 27 masters. Keep the searchable picker. Prioritize visible focus, Input borders, [Aurora](http://localhost:6006/?path=/story/ui-actions-button--expressive-button-appearances) contrast (3.72:1 on hover), conflicting [host resets](http://localhost:6006/?path=/story/ui-navigation-theme-toggle--settings) and the five status consumers. |
| P5.2 | UI Storybook build, [manual guide](../../docs/testing/manual-testing.md#ui-interaction-and-theme-review), [design guidance](../../DESIGN.md#shared-interface-themes-in-figma) and nine-file scope checked. Repository verification passed for the initial sync. See `parity-evidence/checks.md` and `scope.json` alongside the report. The later [browser replay](../../public-packages/ui/tools/design-library.md#match-the-story-to-the-reference) resolved the 11 fixture differences. The [sidebar and Cover checks](../../docs/testing/manual-testing.md#ui-design-library-pilot) record the two outstanding menu warnings. |
