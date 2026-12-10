# UI v2 foundation register

[Migration plan](../../.agents/plans/2026-12-10-ui-package-migration.md) · [Figma foundations](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1173-1040) · [Token reconciliation](https://app.notion.com/p/43131f7bdb568126acc6e335451aa23f) · [Shared theme extraction](https://app.notion.com/p/43131f7bdb568183884cd58966b2b6f7)

Baseline `a14674ad32a9bea4099e0fffcc88d6e2b7b5003d`. The catalog in `packages/ui-v2/UI-CATALOG.md` and the UI v2 conventions predated this extraction. Both tickets are in progress. UIV2-001 remains open.

## Figma and runtime

The [variable register](ui-v2-figma-variables.csv) contains all 340 local variables in 22 collections, expanded into 1,316 mode records on December 10, 2026. Preserve variable and mode IDs. Figma colors use 8-bit sRGB hex with optional alpha. Aliases retain the target ID. The web binding is the Figma author's literal code syntax. CSS source paths are relative to [the shared theme](../../packages/theme/src). A binding or a matching declaration name alone establishes no value parity.

The comparison applies the explicit Palette Pilot brand and Light/Dark role to the HTML root, compiles the shared foundation with Tailwind and resolves the resulting color in Chromium. It compares resolved sRGB values including alpha, following primitive aliases. Of 324 mapped brand/mode/role samples, 319 matched. Page Default, component recipes, and roles without an unambiguous counterpart remain unverified. The separate Mezatonline collection is recorded for inventory only.

| Role | Mode | Figma | Browser | Decision pending |
| --- | --- | --- | --- | --- |
| Muted foreground | Emerald light | `#0b765c` | `#0a8466` | Review text contrast on Emerald surfaces. |
| Primary, ring | Emerald light | `#0c6551` | `#08a97c` | Review action fill with its foreground and focus ring with its adjacent background before changing the ramp. |
| Input | Platform light | `#cfdce7` | `#7d8c9a` | Keep runtime field contrast pending design approval. |
| Input | Platform dark | `#344c5e` | `#627685` | Keep runtime field contrast pending design approval. |

Semantic bindings were present on all five foundation groups. Sample fills on Colors, Geometry, Visual Effects, Motion and Themes referenced Storybook background, foreground or muted foreground. The file also exposed 140 text styles and 13 effect styles. These are structural checks. No variable, mode or binding was edited.

## Source and compatibility decisions

TypeScript preference keys and permitted values live in [config](../../packages/config/src/theme/index.ts). Browser persistence stays in the existing runtime and provider. Portfolio palette and accent data belong to [types](../../packages/types/src/portfolio/themes.ts). The v1 generator writes to the shared CSS asset through its declared export. Import either UI foundation once per document. A mixed v1/v2 host can keep its current v1 import.

| Family | Reference values, source and precedence | Decision |
| --- | --- | --- |
| Colors, brands, modes | `tokens/primitives.css` → `platform.css` / generated `portfolio.css` → `palettes.css` → `theme-modes.css`. Palette selectors combine brand and mode. Portfolio defaults use RGB roles through `foundation/platform-rgb.css` and the v1 portfolio bundle. | Share existing sources. Five discrepancies above require review. |
| Density and spacing | Figma Layout uses px. CSS uses rem. At 16px, `spacing/md` is 12 / 16 / 20px for Compact / Comfortable / Spacious. The eight comfortable steps are 4, 8, 12, 16, 24, 32, 48, 64px. `p-md` reads `--spacing-md`. | Keep `data-spacing`, including legacy spacious aliases. |
| Radius | Base `radius/lg` (ID 365:322) and `rounded-lg` give 8px. Direct `--radius-lg` gives 12px. Legacy border and portfolio selectors override the direct value. Figma Pill is a fixed 9999px. Tailwind multiplies its base by the pill scale. | Keep current v1 output. Do not equate the raw variable and the utility during v2 component migration. |
| Elevation | `--shadow-level` is 0, 1, 2 or 3 for None, Soft, Medium or Strong. Direct variables and inline Tailwind shadow expressions both consume it. | Preserve scoped utility evaluation and Tailwind shadow-color behavior. The single static inline Tailwind definition emits both public CSS variables and utility recipes. |
| Type and scale | Root type preference spans 12–24px. Body/item utilities start at 15/19px at scale 1. Section headings use `clamp(27px, 3vw, 42px)`. CSS owns responsive clamps. Figma type styles are specimens. | Keep font, weight, tracking, line-height and scale preferences. Root-only selectors and preview inheritance belong to UIV2-004. |
| Borders, focus, layout | Border width None / Thin / Base / Thick is 0 / 1 / 2 / 3px. Tailwind maps ring and border to semantic roles. Document focus uses a 2px outline with a 4px offset. Containers are expressed in rem and CSS breakpoints control responsive layout. | Keep existing roles. Check the config `container` preference against the CSS `data-container-size` selector before changing persisted behavior. |
| Blur and opacity | Canonical blur steps are 0, 4, 12, 16, 24, 40, 64px. Opacity is unitless, default 1, steps 0 / .25 / .5 / .75. Legacy `--blur` soft is 8px while `--blur-level` soft is 4px. Legacy medium `--opacity` is .8 while `--opacity-level` is .5. | Keep both legacy meanings. New components use the level role. |
| Motion | Fast / Medium / Slow are 150 / 300 / 500ms. Transition preference None / Base / Smooth / Bouncy maps to 0 / 200 / 400 / 500ms. Smooth/Bouncy animation uses 400/600ms. Figma durations are ms. CSS accepts s or ms. | Keep timing roles separate. Compare emphasized easing in context: interaction and bouncy preferences use different curves. |
| Gradients, perspective and effects | CSS defines subtle/vivid gradient recipes from semantic colors. Flat / Normal / Dramatic perspective is 300 / 800 / 1200px. | Keep the appearance options. Aurora, reveal, shimmer and per-component animations remain owner recipes. |

## Stylesheet disposition

Paths in the left column refer to the original `packages/ui/src/styles/` directory, except the card sheet. See [exports](../../packages/theme/CATALOG.md) and [v1 entry points](../../packages/ui/src/styles/STYLES.md).

| Original sheets | Owner and action |
| --- | --- |
| `tokens/{primitives,palettes,platform,portfolio,theme-modes,appearance,tailwind,typography,base,spacing-utilities}.css` | Extracted to `packages/theme/src/tokens/`. The shared entry includes Tailwind, shadcn CSS and animation utilities once. One dark utility selector supports both class and data attribute hosts. |
| `tokens/index.css`, `foundation.css` | Kept both v1 import contracts. The latter adds v1 aliases, source paths and component styles around the shared foundation. Sidebar defaults now belong to the shared theme. |
| `foundation/{browser-base,document,platform-rgb}.css` | Shared implementations, v1 import adapters. The v1 iframe zoom stays with its original host. Hosts opt into document defaults separately from token-only foundation. |
| `foundation/motion.css`, `../cards/surfaces.css` | Keep feature animations in v1. Removed two duplicated keyframes from motion after matching both definitions. The standalone card sheet still defines both. |
| `foundation/theme-aliases.css` | Keep v1 legacy utility names. |
| `portfolio/{bundle,presets,layouts}.css` | Keep RGB-to-semantic remapping, template-specific styling, and public marker entry. No template migration in this slice. |
| `app.css`, `components.css` | Preserve v1 app and standalone document entries. The standalone sheet imports the shared platform asset without pulling in Tailwind preflight. |

## Verification and release gates

The fixture comparison compiled foundation and full-app CSS from the original checkout before edits, then compared them with the updated entries in Chromium. Across 23 brands × 2 modes × 3 densities (138 combinations per entry), 24 semantic roles and rendered text, fill, padding, radius, shadow and dark display matched their original v1 values. The standalone v2 foundation matched v1 for the same probes. This matrix covers explicit brand hosts. Published pages that omit the brand use a separate adapter and release gate.

Run `pnpm --filter @shared/ui exec vitest run src/styles/tokens src/theme/theme-provider/store.test.ts` for generated palette freshness, contrast and provider tests. Run `pnpm --filter @shared/ui-v2 test` to compile the v1 and v2 public CSS exports. Build the fixture app with `pnpm --filter my-dev-studio build:e2e` and run the appearance and published-portfolio Playwright suites before cutover. Keep UIV2-002 open for palette decisions and the remaining unverified mappings. Keep UIV2-003 open until the dependency and published-page gates are resolved. Existing app entry points provide rollback without migrating any caller to v2.

### Recorded checks

- Node 26.13.1 and pnpm 12.26.0. Frozen workspace installation, export and architecture checks, catalog generation and catalog verification passed.
- The UI unit suite passed 21 targeted cases, including compilation through both public foundation exports. UI typecheck and build, the Studio fixture build and the static Storybook build ran successfully.
- The desktop appearance journeys passed persistence/reset and palette swatches. All nine published-portfolio cases failed. Running those same nine cases in an independently installed and built checkout of the unmodified baseline reproduced the failures. The tests observed unexpected light mode or the Studio theme in place of the requested portfolio theme. Both executions used the same alternate Chromium binary because the pinned Playwright download was unavailable.
- The official DESIGN.md CLI 0.4.0 accepted the alpha schema and references. The rendered guideline was inspected in the md-design.io client viewer. The linter reported 0 errors and 18 warnings. Four contrast warnings apply to transparent surfaces, whose contrast depends on the backdrop; fourteen warnings identify palette tokens without a component reference. The White/Light destructive button documents its override from the palette, `#a82438` on the fill and white on the label.
- Storybook's `storybook-themes--playground` rendered its controls at 1440px and 390px. The repository Markdown link check passed. The full formatting check reported the same two unrelated files on the untouched baseline: `docs/designs/figma-duplicate-component-audit.md` and `section-builder-requirements-and-epic-2026-12-09.md`.
