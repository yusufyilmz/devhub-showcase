# MyDevStudio Figma variables — live inventory and binding protocol

> **Audit:** 2026-12-05; Figma file [`KAr3jKpPrQdfRX4tJ2lR1O`](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio). **Read-only audit:** the Figma variables, modes, collections, and text styles were inspected, **not edited**. Sonnet is actively extending this library. Re-run discovery before using this snapshot; never assume a later sync is complete based on these numbers.

## Source of truth and practical order

1. **Code values and behavior:** [`packages/ui/src/styles/tokens/primitives.css`](../../packages/ui/src/styles/tokens/primitives.css), [`appearance.css`](../../packages/ui/src/styles/tokens/appearance.css), [`typography.css`](../../packages/ui/src/styles/tokens/typography.css), and the rest of [`packages/ui/src/styles/tokens/`](../../packages/ui/src/styles/tokens/); use [`DESIGN.md`](../../DESIGN.md) and real React/Storybook fixtures for behavior.
2. **Existing Figma definitions:** query actual local collections, variables, text styles, component sets and aliases. Use named variables and linked instances where supported; preserve Sonnet's ongoing additions instead of creating parallel tokens.
3. **Live implementation:** on a live page, a source-verified design takes precedence over the V12 reference. V12 supplies user flow and product intent, not a mandatory pixel-for-pixel redesign.
4. **Missing token:** record the missing mapping and tell the token owner (Sonnet). Do not invent a duplicate collection or token in concurrent sessions. Only explicitly agreed new token work changes the foundation.

## Complete collection coverage

| Figma collection | Count | Modes | Intended binding / design usage |
| --- | --: | --- | --- |
| `MyDevStudio · Storybook` | **39** | `Light`, `Dark`, `Cyan` | Semantic surfaces, foregrounds, borders, active/focus and controls for shared UI |
| `MyDevStudio · Palette Pilot` | **37** | `Page Default`, `Copper`, `Cyan`, `Violet`, `Emerald`, `Sand`, `Slate`, `Graphite`, `White`, `Aurora` | Light/Dark role variables across palette variants; do not confuse palette mode with light/dark mode |
| `MyDevStudio · Layout` | **9** | `Comfortable`, `Compact`, `Spacious` | `spacing/*` for Auto Layout gaps/padding/element sizing; `radius/xl` is an alias |
| `MyDevStudio · Status` | **4** | `Light`, `Dark` | `status/green`, `status/red`, `status/blue`, `status/gray` |
| `MyDevStudio · Radius` | **6** | `Base`, `Square`, `Small`, `Rounded`, `Pill` | `radius/*` directly on component rounding |
| `MyDevStudio · Type` | **14** | `Base`, `Small`, `Large` | `text/*` font size, `font/{sans,mono}` families, `weight/*` font weights |
| `MyDevStudio · Motion & Border` | **8** | `Default` | Durations/easing as documentation and prototype guidance; strokes as widths |
| `MyDevStudio · Font` | **1** | `Sans`, `Serif`, `Mono` | `font/body` semantic font-family switch |
| **Total** | **118** | - | **54 existing local text styles** also audited; use named styles, not only raw font properties |

### Layout — exact spacing values in pixels

| Variable      | Compact | Comfortable | Spacious |
| ------------- | ------: | ----------: | -------: |
| `spacing/xs`  |       2 |           4 |        6 |
| `spacing/s`   |       4 |           8 |       10 |
| `spacing/sm`  |       8 |          12 |       16 |
| `spacing/md`  |      12 |          16 |       20 |
| `spacing/lg`  |      16 |          24 |       28 |
| `spacing/xl`  |      24 |          32 |       40 |
| `spacing/2xl` |      32 |          48 |       56 |
| `spacing/3xl` |      48 |          64 |       72 |

`Layout/radius/xl` is an alias to the `Radius` collection. Do not copy its resolved value into a disconnected number.

### Radius — exact values in pixels

| Variable     | Base | Square | Small | Rounded | Pill |
| ------------ | ---: | -----: | ----: | ------: | ---: |
| `radius/xs`  |    2 |      0 |     1 |       3 | 9999 |
| `radius/sm`  |    4 |      0 |     2 |       6 | 9999 |
| `radius/md`  |    6 |      0 |     3 |       9 | 9999 |
| `radius/lg`  |    8 |      0 |     4 |      12 | 9999 |
| `radius/xl`  |   12 |      0 |     6 |      18 | 9999 |
| `radius/2xl` |   16 |      0 |     8 |      24 | 9999 |

### Type and Font

| `Type` variable | Small | Base | Large |
| --------------- | ----: | ---: | ----: |
| `text/xs`       |  10.5 |   12 |  13.5 |
| `text/sm`       | 12.25 |   14 | 15.75 |
| `text/base`     |    14 |   16 |    18 |
| `text/lg`       | 15.75 |   18 | 20.25 |
| `text/xl`       |  17.5 |   20 |  22.5 |
| `text/2xl`      |    21 |   24 |    27 |
| `text/3xl`      | 26.25 |   30 | 33.75 |

`Type/font/sans = Geist`, `Type/font/mono = Geist Mono` in all three size modes. `Type/weight/{light,normal,medium,semibold,bold} = {300,400,500,600,700}` respectively. The **separate** `Font/font/body` switches with modes: `Sans = Geist`, `Serif = Source Serif 4`, `Mono = Geist Mono`. Preserve intended font-family roles and named text styles; never assume `Type` size mode changes font family.

**54 local text styles** exist; their families include legacy `h1/h2/...`, `MyDevStudio / Sections / Geist / ...`, `Sonnet/...`, and `Code/Text/...`, `Code/Heading/...`, `Code/Mono/...`. Prefer style matching the approved component and code; verify `textStyleId` is nonempty for text roles that have an appropriate named style, and match variable-mode behaviors where available. Do not mass-replace an approved Sonnet typography treatment with an unrelated legacy Inter style.

### Motion, Border, and Status

- **Motion:** `duration/fast-ms = 150`, `duration/medium-ms = 300`, `duration/slow-ms = 500`; `easing/standard = cubic-bezier(0.4, 0, 0.2, 1)`; `easing/emphasized = cubic-bezier(0.4, 0, 0.6, 1)`.
- **Stroke:** `border/thin = 1`, `border/base = 2`, `border/thick = 3` (stroke width).
- **Status:** `status/green`, `status/red`, `status/blue`, `status/gray` each define Light and Dark values. Use for statuses, not as arbitrary decorative brand colors.

### Semantic colors and palettes — all names audited

**Storybook (39; modes Light/Dark/Cyan):**

- **Shared semantic roles (28):** `background`, `foreground`, `card`, `card-foreground`, `primary`, `primary-foreground`, `muted`, `muted-foreground`, `border`, `accent`, `destructive`, `destructive-foreground`, `border-strong`, `border-soft`, `border-glass`, `primary-tint`, `primary-gradient`, `accent-gradient`, `card-glass`, `card-translucent`, `foreground-hover`, `primary-wash`, `cta-gradient-start`, `card-gradient-start`, `card-gradient-end`, `card-header-start`, `card-muted-start`, `card-subtle-start`.
- **Controls (11):** `controls/input`, `controls/popover`, `controls/popover-foreground`, `controls/accent`, `controls/accent-foreground`, `controls/ring`, `controls/input-surface`, `controls/tab-active-surface`, `controls/tab-active-border`, `controls/tab-inactive-label`, `controls/destructive`.

**Palette Pilot (37; 10 palette modes):**

- **Light and Dark matching pairs (18 role names):** `background`, `foreground`, `card`, `card-foreground`, `muted`, `muted-foreground`, `border`, `border-strong`, `primary`, `primary-foreground`, `controls/input`, `controls/popover`, `controls/popover-foreground`, `controls/accent`, `controls/accent-foreground`, `controls/ring`, `controls/input-surface`, `controls/destructive`.
- **One additional Light-only role:** `Light/controls/tab-inactive-label`.
- For each paired role, the actual variable name starts `Light/` or `Dark/` and shares the selected palette mode. Do not infer dark mode automatically from palette selection.

Some Storybook values alias into Palette Pilot or other variables. Preserve aliases. At audit time all Storybook, Palette Pilot and Status color variables reported `ALL_SCOPES`, whereas noncolor tokens had narrower scopes; record this as an **optional token-owner QA review**, not an instruction to rewrite variables while Sonnet is editing.

## Source-vs-Figma fidelity and genuine gaps

- The code's [`appearance.css`](../../packages/ui/src/styles/tokens/appearance.css) defines `data-spacing`, `data-radius`, `data-font`, `data-weight`, `data-scale`, `data-border`, `data-transition`, shadow, blur, surface and other appearance controls. Figma's eight audited collections cover many but not all as dedicated native variables.
- **Not observed as separate collections** in this audit: named shadow, blur, opacity, tracking, container-size, transition variants, or surface-treatment variables. This does **not** prove missing behavior in components/styles. Inspect real Figma effects/styles first, then ask Sonnet to map genuine gaps; never manufacture a second design system.
- **Existing colors are not all product themes.** Palette Pilot has 10 palette modes; the React application may expose additional themes and accents. Do not reduce the website's runtime theme list to the Figma pilot mode count.
- **Prototypes cannot directly play CSS easing string values** just because the variables exist. Match intent in Figma interaction/prototype settings and document what is static/prototyped/runtime verified.
- **Source files may be updated while agents work.** Confirm current code values, Figma modes, and live implementation for each handoff.

## Mandatory agent checklist (repeat per family or page)

- [ ] Read current token CSS and inspect every Figma collection/mode/style used by the target before design. Reconcile naming, source values and intended semantics.
- [ ] Record design-system dependency map: section masters, buttons, cards, icons, controls, semantic color aliases, text styles, density, shape and font modes.
- [ ] Bind fills/strokes, gaps/padding, radii, text sizes/families/weights, and stroke widths to existing Figma variables wherever that binding is supported; preserve live component instances and native properties.
- [ ] Check the relevant **Theme × Density × Radius × Type × Font** combinations. Use representative modes, not all combinations by brute force, with 1440/375 and 768 when structure changes.
- [ ] Check status colors, motion durations/easing, accessibility/reduced-motion, content overflow and long Turkish copy where applicable.
- [ ] Compare Figma mode outcomes with real React/Storybook styling for the corresponding source configuration; record intentional divergences and unsupported bindings.
- [ ] Do not create/rename/reorganize collections, variables or existing component masters while Sonnet is still extending tokens and Opus is reviewing sections.
- [ ] Report variable ID/name, applied mode, component and screenshot evidence at Sonnet → Opus handoff; Opus checks actual bindings, not merely visual resemblance.
- [ ] Record any missing source↔Figma mapping as a gap with owner, without duplicate tokens or arbitrary fixed values.

## Open shadow-token code gate (do not duplicate Figma tokens)

- [ ] Resolve the canonical code shadow presets and mismatched `--shadow-*` declarations in [the shadow reconciliation plan](2026-12-05-shadow-tokens-code-reconciliation.md).
- [ ] Only after code is final and Sonnet finishes variable work, consider one `shadow-level` Figma variable with None/Soft/Medium/Strong modes and `shadow/xs…2xl` geometry from `tailwind.css` at level 1.
- [ ] Re-audit for an existing shadow variable/effect style before creating a new one; Opus confirms CSS/Figma parity rather than visual approximation.
