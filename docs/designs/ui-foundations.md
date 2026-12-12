# UI v2 foundation register

[Migration plan](../../.agents/plans/2026-12-12-ui-design-library.md) · [Figma foundations](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1173-1040) · [Token reconciliation](https://app.notion.com/p/43131f7bdb568126acc6e335451aa23f) · [Shared theme extraction](https://app.notion.com/p/43131f7bdb568183884cd58966b2b6f7)

December 12, 2026 · Design Library at `e2ed5844` plus local work. The [migration register](ui-migration-register.csv) tracks acceptance. The historical decisions below remain in force unless superseded by current measurements.

## Figma and runtime

Use the [live Figma lookup](../../packages/ui/tools/design-library.md#look-up-one-variable-or-frame) for the relevant layer and mode. Preserve alias IDs and opacity modifiers. Compare WEB bindings to [the shared theme](../../packages/theme/src) and [the theme mapping](../../DESIGN.md#effects-and-motion-variables). The December 12 Appearance audit covered 46 variables across 172 mode values.

Chromium matched 567 palette samples across Copper, Platform, Violet, Emerald, Sand, Slate, Graphite, White and Aurora in Light and Dark. Read computed RGB with alpha set to one and measure alpha independently to avoid premultiplied rounding. Allow one 8-bit step. The 144 numeric effect comparisons also passed at None, Subtle, Balanced and Expressive. Other products and unrepresented brand modes are outside this pass.

### Scoped appearance verification

The [pilot comparison](../../packages/ui/tools/design-library.md#replay-the-pilot-in-chromium) checks the six native shadow styles and strength variable `1184:1049` in Light and Dark at the document root and in a nested scope. All 96 cases passed after recomputing the public custom properties at each scope. Previously 36 nested direct reads retained Soft. Inline utilities already passed. The same browser comparison against compiled CSS passed 120 radius and 324 text-size cases at a 16px root. Pill radii are compared after visual clamping.

The [scope story](../../packages/ui/src/theme/theme-scope/ThemeScope.stories.tsx) pairs direct variables with utilities. Figma Type scale `font/serif` uses Georgia, while Font family Serif uses Source Serif 4. Retain the existing Georgia stack pending design reconciliation. Figma Page Default and Platform have distinct dark palettes. Check the actual layer binding before changing colors. For example, [Input](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=199-2230) uses muted foreground and matches #536981 in the Platform Light story.

### Resolved color decisions

| Role | Mode | Decision |
| --- | --- | --- |
| Primary, ring, muted text | Emerald light | `#0c6551`, `#0c6551`, `#0b765c`. The muted value is the new `--clr-emerald-450` primitive. |
| Primary, ring, muted text | Violet and Slate light | Step 400 of each ramp. |
| Muted text, ring | White light | `--clr-gray-400`. |
| Accent foreground | White dark | `--clr-gray-200`. |
| Sidebar primary and ring | Emerald, Violet, Slate light; White light ring | Follow `--primary` and `--ring`, which they already duplicated. |
| Filled danger action | Violet, Emerald, Sand, Slate light | `--button-danger-fill` is `#a82438` with white. `--destructive` is unchanged for error and validation text. |
| Input | Platform light and dark | Source mixes kept; Figma now matches them. |

The rows below are corrected in code only. Figma has not been changed.

| Role | Mode | Decision |
| --- | --- | --- |
| Primary, ring, muted text, sidebar primary and ring | Aqua, Blue, Cyan, Gray, Green, Indigo, Magenta, Moss, Orange, Pink, Red and Yellow light | Step 400 of each ramp. |
| Filled danger action | The same 12 palettes, light | `#a82438` with white. |
| Muted text, ring, sidebar ring | Studio light | `--clr-cyan-400`. |
| `--info-foreground` | All | Black, like success and warning (was white, 2.99:1 on `--info`). Figma `info-foreground` (`VariableID:737:8114`) aliases white until it is updated. |

Filled danger buttons in both UI packages read the action roles. Appearance thumbnails for Subtle and Vivid use the shared `--gradient` recipes.

### Open gaps

- Figma has no Palette Pilot mode for Aqua, Blue, Burgundy, Cyan, Gray, Green, Indigo, Magenta, Moss, Orange, Pink, Red, Studio or Yellow. Do not import them as approved designs before their contrast is decided.
- In code, all 14 of those now pass in Light and Dark for text on background, card, muted, secondary and accent fills (4.5:1) and for focus rings on background, card and muted (3:1). This was sampled in Chromium on December 10, 2026. Dark colors did not change. These palettes still lack a matching Palette Pilot mode.
- Still below 4.5:1: `--destructive` used as text or under white (about 3:1), and some dark primaries used as bare text, such as the brand Tag in Violet dark (2.77:1).
- The Figma gradient paint styles scale with the shape, so exact CSS angles on rectangles need a visual check.
- UI v2 Card has its own glass and gradient recipes. The six legacy gradient helpers do not prove Card parity.

Semantic bindings were present on all five foundation groups. Sample fills on Colors, Geometry, Visual Effects, Motion and Themes referenced Storybook background, foreground or muted foreground. The file also exposed 140 text styles and 13 effect styles. These are structural checks from the first pass.

## Source and compatibility decisions

TypeScript preference keys and permitted values live in [config](../../packages/config/src/theme/index.ts). Browser persistence stays in the existing runtime and provider. Portfolio palette and accent data belong to [types](../../packages/types/src/portfolio/themes.ts). The v1 generator writes to the shared CSS asset through its declared export. Import either UI foundation once per document. A mixed v1/v2 host can keep its current v1 import.

| Family | Reference values, source and precedence | Decision |
| --- | --- | --- |
| Colors, brands, modes | `tokens/primitives.css` → `platform.css` / generated `portfolio.css` → `palettes.css` → `theme-modes.css`. Palette selectors combine brand and mode. Portfolio defaults use RGB roles through `foundation/platform-rgb.css` and the v1 portfolio bundle. | Share existing sources. The reconciled roles are listed above. |
| Density and spacing | Figma Layout uses px. CSS uses rem. At 16px, `spacing/md` is 12 / 16 / 20px for Compact / Comfortable / Spacious. The eight comfortable steps are 4, 8, 12, 16, 24, 32, 48, 64px. `p-md` reads `--spacing-md`. | Keep `data-spacing`, including legacy spacious aliases. |
| Radius | Base `radius/lg` (ID 365:322), `rounded-lg` and `var(--radius-lg)` all give 8px; `data-radius` scales them. Published portfolios override the direct variables with the owner's radius. Figma Pill is a fixed 9999px. Tailwind multiplies its base by the pill scale. | Use `rounded-*` in components. Plain CSS may read `var(--radius-lg)` and `var(--radius-xl)`. |
| Elevation | `--shadow-level` is 0, 1, 2 or 3 for None, Soft, Medium or Strong. Direct variables and inline Tailwind shadow expressions both consume it. | Keep one recipe per size. Expand it with Tailwind's `--theme()` at each scope to preserve local evaluation and utility shadow colors. |
| Type and scale | Root type preference spans 12–24px. Body/item utilities start at 15/19px at scale 1. Section headings use `clamp(27px, 3vw, 42px)`. CSS owns responsive clamps. Figma type styles are specimens. | Keep font, weight, tracking, line-height and scale preferences. Root-only selectors and preview inheritance belong to UIV2-004. |
| Borders, focus, layout | Border width None / Thin / Base / Thick is 0 / 1 / 2 / 3px. Tailwind maps ring and border to semantic roles. Document focus uses a 2px outline with a 4px offset. Containers are expressed in rem and CSS breakpoints control responsive layout. | Keep existing roles. Check the config `container` preference against the CSS `data-container-size` selector before changing persisted behavior. |
| Blur and opacity | Canonical blur steps are 0, 4, 12, 16, 24, 40, 64px. Opacity is unitless, default 1, steps 0 / .25 / .5 / .75. Legacy `--blur` soft is 8px while `--blur-level` soft is 4px. Legacy medium `--opacity` is .8 while `--opacity-level` is .5. | Keep both legacy meanings. New components use the level role. |
| Motion | Fast / Medium / Slow are 150 / 300 / 500ms. Transition preference None / Base / Smooth / Bouncy maps to 0 / 200 / 400 / 500ms. Smooth/Bouncy animation uses 400/600ms. Figma durations are ms. CSS accepts s or ms. | Keep timing roles separate. Compare emphasized easing in context: interaction and bouncy preferences use different curves. |
| Gradients, perspective and effects | CSS defines subtle/vivid gradient recipes from semantic colors. Flat / Normal / Dramatic perspective is 300 / 800 / 1200px. | Keep the appearance options. Aurora, reveal, shimmer and per-component animations remain owner recipes. |

## Stylesheet disposition

Paths in the left column refer to the original `packages/ui/src/styles/` directory, except the card sheet. See [exports](../../packages/theme/CATALOG.md) and [v1 entry points](../../packages/ui_old/src/styles/STYLES.md).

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

Run `pnpm --filter @shared/ui_old exec vitest run src/styles/tokens src/theme/theme-provider/store.test.ts` for generated palette freshness, contrast and provider tests. Run `pnpm --filter @shared/ui test` to compile the v1 and v2 public CSS exports. Build the fixture app with `pnpm --filter my-dev-studio build:e2e` and run the appearance and published-portfolio Playwright suites before cutover. Keep UIV2-002 open for palette decisions and the remaining unverified mappings. Keep UIV2-003 open until the dependency and published-page gates are resolved. See the [consumer rollback procedure](../conventions.md#adopting-ui-v2-beside-ui-v1).

### Recorded checks

- Node 26.13.1 and pnpm 12.26.0. Frozen workspace installation, export and architecture checks, catalog generation and catalog verification passed.
- The UI unit suite passed 21 targeted cases, including compilation through both public foundation exports. UI typecheck and build, the Studio fixture build and the static Storybook build ran successfully.
- The desktop appearance journeys passed persistence/reset and palette swatches. All nine published-portfolio cases failed. Running those same nine cases in an independently installed and built checkout of the unmodified baseline reproduced the failures. The tests observed unexpected light mode or the Studio theme in place of the requested portfolio theme. Both executions used the same alternate Chromium binary because the pinned Playwright download was unavailable.
- Token reconciliation: `pnpm exec vitest run --project @shared/ui packages/ui_old/src/styles/tokens` covers the approved roles and their contrast. `npx @google/design.md@0.4.0 lint DESIGN.md` (still the latest release) reported 0 errors and 19 warnings. The added warning is ghost-button text measured against a transparent background; on the white canvas it is 7:1. The md-design.io rendered review was not repeated.
- The official DESIGN.md CLI 0.4.0 accepted the alpha schema and references. The rendered guideline was inspected in the md-design.io client viewer. The linter reported 0 errors and 18 warnings. Four contrast warnings apply to transparent surfaces, whose contrast depends on the backdrop; fourteen warnings identify palette tokens without a component reference. The White/Light destructive button documents its override from the palette, `#a82438` on the fill and white on the label.
- Storybook's `storybook-themes--playground` rendered its controls at 1440px and 390px. The repository Markdown link check passed. The full formatting check reported the same two unrelated files on the untouched baseline: `docs/designs/figma-duplicate-component-audit.md` and `section-builder-requirements-and-epic-2026-12-09.md`.

## Effect intensity tokens (UIV2-044, December 11, 2026)

Source: Figma Effects / Intensity. Implemented once in `packages/theme/src/tokens/effects.css` (imported from `tokens/index.css`). Pick a level with `data-effect-intensity="none | subtle | balanced | expressive"`; Balanced is the default. The recipes that read them live in [effect-recipes.css](../../packages/theme/src/tokens/effect-recipes.css), so any element can carry them without a component: `data-material`, `data-border-effect`, `data-elevation`, `data-fill`, `data-mask`, `data-lighting`, `data-hover`, `data-pointer`, `data-reveal`, `data-parallax`, `data-scroll-progress`, `data-text-effect`, `data-marquee`, `data-transition-effect`, `data-motion="glow"`, `data-background-effect` and `data-background-image`. Fixed values per effect are presets in `effects.css`. In Figma each preset family is a collection whose modes are the attribute values: Effects / Background effect (`data-background-effect`; Platform and Login orbit share one mode because they share one rule), Effects / Background image (`data-background-image`), Effects / Lighting (`data-lighting`) and Effects / Mask (`data-mask`). Single-value presets (floating glass, button glow, pattern, wash, text-gradient, marquee and crossfade durations) sit in Effects / Surfaces. Durations are stored in ms; a 0 in a Background effect or Lighting mode means that recipe does not read the value. None removes decoration while keeping content, outlines and focus.

| Candidate | Disposition | Owner |
| --- | --- | --- |
| Glow opacity, blur, spread | Shared token (`--effect-glow-*`, colour aliases `--primary`) | `effects.css` |
| Ambient shadow opacity, blur, y, spread | Shared token (`--effect-ambient-shadow-*`); x is always 0; separate from canonical elevation | `effects.css` |
| Glass, frosted, translucent opacity; glass and frosted blur; glass border opacity | Shared token (`--effect-glass-*`, `--effect-frosted-*`, `--effect-translucent-*`); colour aliases `--card` | `effects.css` |
| Gradient opacity | Shared token; start `--primary`, end `--accent`; subtle/vivid gradient recipes unchanged | `effects.css` |
| Decorative border width, beam width and intensity, shine opacity | Shared token (`--effect-border-width`, `--effect-beam-*`, `--effect-shine-opacity`) | `effects.css` |
| Pattern size, gap, opacity | Shared token (`--effect-pattern-*`) | `effects.css` |
| Duration, delay, easing | Existing equivalent (`--transition-*`, `--ease-in-out`, `--motion-scale`) | `appearance.css`, `motion.css` |
| Perspective | Existing equivalent (`--perspective`) | `appearance.css` |
| Displacement, scale, rotate, tilt, parallax, reveal distance, mask, spring | Component recipe; promote only when a real consumer needs a scalar | UI v2 feature |
| Preview-only Booleans and accessibility gates | Design-only / runtime preference (`resolveMotion`, OS setting) | `preference.ts` |

The December 12 refresh covers the variable inventory and raw intensity values. Full visual checks of combinations, missing brand modes and publication remain open. See [token tests](../../packages/ui/src/motion/effect-tokens.test.ts) and the [browser checklist](../testing/manual-testing.md#ui-design-library-pilot).
