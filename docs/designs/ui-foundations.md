# UI v2 foundation register

[Migration plan](../../.agents/plans/2026-12-12-ui-design-library.md) · [Figma foundations](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3845-22151) · [Token reconciliation](https://app.notion.com/p/43131f7bdb568126acc6e335451aa23f) · [Shared theme extraction](https://app.notion.com/p/43131f7bdb568183884cd58966b2b6f7)

December 13, 2026 · Design Library at `0f67e05d` plus local work. The [migration register](ui-migration-register.csv) tracks acceptance. Use [DESIGN.md](../../DESIGN.md#03-theme-and-token-foundations) for current theme rules and [effects and motion](../../DESIGN.md#effects-and-motion-variables). This register records the Figma comparison, migration decisions and checks.

## Figma and runtime

Select a frame in [Foundations](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3845-22151) and apply variable modes. Clear a local selection to inherit the parent frame’s setting.

| Figma control | Choices | CSS |
| --- | --- | --- |
| Theme | Platform or Studio | `data-theme` |
| Mode | Light or Dark | `data-mode` |
| Brand | Default follows the theme. A color overrides primary, primary foreground and ring. | Omit `data-brand` for Default |
| Shadow | Soft by default, None, Medium or Strong | `data-shadow` |
| Radius | Base, Square, Small, Rounded or Pill | `data-radius` |
| Spacing | Comfortable, Compact or Spacious | `data-spacing` |

Bind components to semantic variables in Mode. Keep the preset values behind those bindings. The [shadow recipes](../../packages/theme/src/tokens/appearance/shadow.css) use black in Light and 32% of the current primary mixed with black in Dark. Soft xs uses 6% and 25% opacity, with a 1px blur. Soft sm uses 7.5% and 31.25%, with a 3px blur.

December 13 verification covered 40 combinations of Theme, Mode and Brand in Figma. Background, card, primary, primary foreground and ring matched all 200 expected values. The six shadow styles retained their IDs and bindings. All 960 shadow color and opacity checks passed across four strengths. The existing Figma-only `border-strong` roles have no matching CSS token.

The local Chromium comparison passed 96 elevation checks. Nine other pilot comparisons differed from their references. The shared library was left unpublished.

### December 12 comparison baseline

Use the [live Figma lookup](../../packages/ui/tools/design-library.md#look-up-one-variable-or-frame) for the relevant layer and mode. Preserve alias IDs and opacity modifiers. Compare WEB bindings to [the shared theme](../../packages/theme/src) and [the theme mapping](../../DESIGN.md#effects-and-motion-variables). The December 12 Appearance audit covered 46 variables across 172 mode values.

Chromium matched 567 palette samples across Copper, Platform, Violet, Emerald, Sand, Slate, Graphite, White and Aurora in Light and Dark. Read computed RGB with alpha set to one and measure alpha independently to avoid premultiplied rounding. Allow one 8-bit step. The 144 numeric effect comparisons also passed at None, Subtle, Balanced and Expressive. Other products and unrepresented brand modes are outside this pass.

### Scoped appearance verification

The [pilot comparison](../../packages/ui/tools/design-library.md#replay-the-pilot-in-chromium) checks the six native shadow styles and strength variable `1184:1049` in Light and Dark at the document root and in a nested scope. All 96 cases passed after recomputing the public custom properties at each scope. Previously 36 nested direct reads retained Soft. Inline utilities already passed. The same browser comparison against compiled CSS passed 120 radius and 324 text-size cases at a 16px root. Pill radii are compared after visual clamping.

The [scope story](../../packages/ui/src/theme/theme-scope/ThemeScope.stories.tsx) pairs direct variables with utilities. Figma Type scale `font/serif` uses Georgia, while Font family Serif uses Source Serif 4. Retain the existing Georgia stack pending design reconciliation. Published pages retain their separate dark palette. Brand Default on a themed frame follows its Theme. Check the actual layer binding before changing colors. For example, [Input](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=199-2230) uses muted foreground and matches #536981 in the Platform Light story.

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

- Figma has no Palette Pilot mode for Aqua, Blue, Burgundy, Gray, Green, Indigo, Magenta, Moss, Orange, Pink, Red or Yellow. Do not import them as approved designs before their contrast is decided.
- In code, those colors now pass in Light and Dark for text on background, card, muted, secondary and accent fills (4.5:1) and for focus rings on background, card and muted (3:1). This was sampled in Chromium on December 10, 2026. Dark colors did not change. These palettes still lack a matching Palette Pilot mode.
- Still below 4.5:1: `--destructive` used as text or under white (about 3:1), and some dark primaries used as bare text, such as the brand Tag in Violet dark (2.77:1).
- The Figma gradient paint styles scale with the shape, so exact CSS angles on rectangles need a visual check.
- UI v2 Card has its own glass and gradient recipes. The six legacy gradient helpers do not prove Card parity.

Semantic bindings were present on all five foundation groups. Sample fills on Colors, Geometry, Visual Effects, Motion and Themes referenced Storybook background, foreground or muted foreground. The file also exposed 140 text styles and 13 effect styles. These are structural checks from the first pass.

## Compatibility follow-up

- Figma Layout uses px. CSS uses rem. Compare density values at a 16px root using the [spacing reference](../../DESIGN.md#spacing).
- Figma Pill uses a fixed 9999px. Tailwind scales the base pill radius, so the browser comparison uses the visually clamped radius.
- Legacy Soft blur was 8px versus 4px for `--blur-level`. Legacy medium opacity was 0.8 versus 0.5 for `--opacity-level`. See the [theming pipeline](../../DESIGN.md#theming-pipeline) for current usage.
- UIV2-004 tracks root-only typography selectors and preview inheritance. Verify that the config `container` preference reaches `data-container-size` before changing persisted behavior.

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

Run `pnpm --filter @shared/ui exec vitest run src/styles/tokens src/theme/theme-provider/store.test.ts` for generated palette freshness, contrast and provider tests. Run `pnpm --filter @shared/ui test` to compile the v1 and v2 public CSS exports. Build the fixture app with `pnpm --filter my-dev-studio build:e2e` and run the appearance and published-portfolio Playwright suites before cutover. Keep UIV2-002 open for palette decisions and the remaining unverified mappings. Keep UIV2-003 open until the dependency and published-page gates are resolved. See the [consumer rollback procedure](../conventions.md#adopting-ui-v2-beside-ui-v1).

### Recorded checks

- Node 26.13.1 and pnpm 12.26.0. Frozen workspace installation, export and architecture checks, catalog generation and catalog verification passed.
- The UI unit suite passed 21 targeted cases, including compilation through both public foundation exports. UI typecheck and build, the Studio fixture build and the static Storybook build ran successfully.
- The desktop appearance journeys passed persistence/reset and palette swatches. All nine published-portfolio cases failed. Running those same nine cases in an independently installed and built checkout of the unmodified baseline reproduced the failures. The tests observed unexpected light mode or the Studio theme in place of the requested portfolio theme. Both executions used the same alternate Chromium binary because the pinned Playwright download was unavailable.
- Token reconciliation: `pnpm exec vitest run --project @shared/ui packages/ui/src/styles/tokens` covers the approved roles and their contrast. `npx @google/design.md@0.4.0 lint DESIGN.md` (still the latest release) reported 0 errors and 19 warnings. The added warning is ghost-button text measured against a transparent background; on the white canvas it is 7:1. The md-design.io rendered review was not repeated.
- The official DESIGN.md CLI 0.4.0 accepted the alpha schema and references. The rendered guideline was inspected in the md-design.io client viewer. The linter reported 0 errors and 18 warnings. Four contrast warnings apply to transparent surfaces, whose contrast depends on the backdrop; fourteen warnings identify palette tokens without a component reference. The White/Light destructive button documents its override from the palette, `#a82438` on the fill and white on the label.
- Storybook's `storybook-themes--playground` rendered its controls at 1440px and 390px. The repository Markdown link check passed. The full formatting check reported the same two unrelated files on the untouched baseline: `docs/designs/figma-duplicate-component-audit.md` and `section-builder-requirements-and-epic-2026-12-09.md`.

## Effect intensity reconciliation (UIV2-044)

The Figma intensity modes map to the [shared effect presets](../../DESIGN.md#effects-and-motion-variables). Figma has separate preset collections for Background effect, Background image, Lighting and Mask. Platform and Login orbit share one mode and CSS rule. Effects / Surfaces holds single-value presets for floating glass, button glow, pattern, wash, text gradient, marquee and crossfade. A zero duration in a Background effect or Lighting mode marks an unused input for that recipe.

The December 12 refresh covers the variable inventory and raw intensity values. Full visual checks of combinations, missing brand modes and publication remain open. See [token tests](../../packages/ui/src/motion/effect-tokens.test.ts) and the [browser checklist](../testing/manual-testing.md#ui-design-library-pilot).
