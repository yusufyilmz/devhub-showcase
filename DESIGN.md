---
version: alpha
name: MyDevStudio
description: A portfolio and CV studio with two surfaces. Published pages sit on a deep navy canvas with a single cyan accent, Geist headlines, and quiet section cards. Editing chrome uses the shared UI kit — near-black ink on white, a gray scale, and small rounded controls. Color brands can swap, but the shape of the interface stays the same.

colors:
  ink: "#0a0a0a"
  canvas: "#ffffff"
  canvas-studio: "#090f1a"
  surface: "#f9f9f9"
  surface-studio: "#101929"
  surface-studio-soft: "#162234"
  surface-studio-light: "#f6f8fb"
  ink-studio: "#eaf1f9"
  ink-studio-light: "#192a3d"
  muted: "#595959"
  muted-studio: "#a0b1c6"
  muted-studio-light: "#536981"
  hairline: "color-mix(in srgb, #0a0a0a 14%, transparent)"
  hairline-studio: "#2b3c51"
  hairline-studio-light: "#cfdce7"
  primary: "#0a0a0a"
  on-primary: "#ffffff"
  secondary: "#151515"
  on-secondary: "#ededed"
  accent: "#67d8e7"
  accent-light: "#0d6e84"
  accent-brand: "#049ee2"
  destructive: "#a94139"
  danger-studio: "#ff9499"
  danger-studio-light: "#a82438"
  ring: "#595959"
  card: "#f9f9f9"
  popover: "#ffffff"
  platform-canvas: "#0b111b"
  platform-ink: "#edf3fa"
  platform-card: "#0d1420"
  platform-primary: "#76e0eb"
  platform-on-primary: "#0a212c"
  platform-canvas-light: "#f6f8fb"
  platform-ink-light: "#192a3d"
  platform-card-light: "#ffffff"
  platform-primary-light: "#0d6e84"
  platform-on-primary-light: "#f6f8fb"

typography:
  display:
    fontFamily: "var(--font-geist-sans), Geist, system-ui, sans-serif"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.025em
  h2:
    fontFamily: "var(--font-geist-sans), Geist, system-ui, sans-serif"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.025em
  h3:
    fontFamily: "var(--font-geist-sans), Geist, system-ui, sans-serif"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.025em
  h4:
    fontFamily: "var(--font-geist-sans), Geist, system-ui, sans-serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.025em
  lead:
    fontFamily: "var(--font-geist-sans), Geist, system-ui, sans-serif"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.625
    letterSpacing: 0
  body:
    fontFamily: "var(--font-geist-sans), Geist, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: 0
  body-sm:
    fontFamily: "var(--font-geist-sans), Geist, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: 0
  button:
    fontFamily: "var(--font-geist-sans), Geist, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: 0
  caption:
    fontFamily: "var(--font-geist-sans), Geist, system-ui, sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  eyebrow:
    fontFamily: "var(--font-mono, ui-monospace), monospace"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.6
    letterSpacing: 0.15em
  code:
    fontFamily: "var(--font-mono, ui-monospace), monospace"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0

rounded:
  xs: 2px
  sm: 4px
  md: 6px
  lg: 8px
  xl: 12px
  2xl: 16px
  pill: 9999px

spacing:
  unit: 4px
  xs: 4px
  s: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px

components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.lg}"
    height: 32px
    padding: 0 10px
  button-secondary:
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.lg}"
    height: 32px
    padding: 0 10px
  button-outline:
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    height: 32px
    padding: 0 10px
  button-ghost:
    textColor: "{colors.muted}"
    rounded: "{rounded.lg}"
    height: 32px
    padding: 0 10px
  button-destructive:
    backgroundColor: "{colors.danger-studio-light}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.lg}"
    height: 32px
    padding: 0 10px
  icon-button:
    # Default variant of presentation="icon". Compact icon sizes are documented below.
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    size: 36px
  badge:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.pill}"
    height: 22px
    padding: 0 8px
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: 16px
  input:
    # Default input uses shadow-sm and a 2px focus ring with a ring-colored border.
    # Portfolio size uses the card surface and rounded.2xl.
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: 36px
    padding: 0 12px
  textarea:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: 64px
    padding: 8px 12px
  card-ghost:
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
  card-outline:
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
  header-floating:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.2xl}"
    height: 56px
  dialog:
    # 145deg gradient from 8.5% primary mixed into card to card at 75%.
    # shadow-lg, max-w-lg by default (sm: max-w-sm, lg: max-w-2xl).
    # The close control is inset by spacing.md from the top and right.
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.2xl}"
    padding: 24px
  section-card:
    backgroundColor: "{colors.surface-studio}"
    textColor: "{colors.ink-studio}"
    rounded: 14px
    padding: 24px
  studio-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.canvas-studio}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.lg}"
    height: 46px
    padding: 12px 24px
  platform-page:
    backgroundColor: "{colors.platform-canvas}"
    textColor: "{colors.platform-ink}"
  platform-card:
    backgroundColor: "{colors.platform-card}"
    textColor: "{colors.platform-ink}"
  platform-button:
    backgroundColor: "{colors.platform-primary}"
    textColor: "{colors.platform-on-primary}"
  platform-page-light:
    backgroundColor: "{colors.platform-canvas-light}"
    textColor: "{colors.platform-ink-light}"
  platform-card-light:
    backgroundColor: "{colors.platform-card-light}"
    textColor: "{colors.platform-ink-light}"
  platform-button-light:
    backgroundColor: "{colors.platform-primary-light}"
    textColor: "{colors.platform-on-primary-light}"
---

# MyDevStudio

## Overview

Use [packages/ui](packages/ui/CATALOG.md#component-index) for shared components and [packages/theme](packages/theme/src/tokens/index.css) for design tokens. Run `pnpm storybook` to review the [current library](http://localhost:6006/?path=/story/storybook-welcome--welcome).

Published portfolios read as a dark studio: navy canvas, one cyan accent, Geist for reading, and a mono eyebrow for labels. The shared UI kit in `packages/ui` is the editing surface. It is closer to a compact product UI: white canvas, near-black primary, gray secondary, and small 8px corners.

The YAML describes the White/Light reference UI at comfortable density and base radius. Studio and portfolio entries describe named surfaces. Resolve other brands, modes and preferences through the shared theme. Update this document alongside changes to canonical values. See the [foundation register](docs/designs/ui-foundations.md) for Figma gaps, migration decisions and verification results.

### AI lookup guide

Before reading the full design reference, run these commands from the repository root:

```sh
pnpm --silent lookup design "spacing" --limit 1 --max-tokens 1000
pnpm --silent lookup design "typography" --limit 1
pnpm --silent lookup catalog "button" --package @shared/ui --limit 2
```

Use a few specific keywords: text searches require every query word to match. Results retain source references, parent prerequisites and named global constraints. Follow `hasMore` with `--cursor '<cursor>'` using the same query and filters. Retrieve a result or oversized-record locator with `pnpm --silent lookup section '<id>' --max-tokens 4000`. Increase the budget when a complete section does not fit; a budget failure does not mean the design rule is absent. Read the relevant design rules and mandatory instructions before implementation.

See the [AI quick start](.agents/README.md) and [full CLI usage](tools/cli/README.md#token-bounded-repository-lookup).

### 01 Design principles and sources of truth

| Question | Source of truth |
| --- | --- |
| How does it look? | The approved Figma master (see Figma governance and visual acceptance) |
| How does it behave and ship? | The React source in `packages/ui/src` |
| Which tokens exist? | `packages/theme/src/tokens` |
| Which components and exports exist? | [`packages/ui/CATALOG.md`](packages/ui/CATALOG.md) and `packages/ui/package.json` exports |
| Where are designs and plans? | [`docs/designs/README.md`](docs/designs/README.md) |

Principles: one accent per page; components consume semantic tokens and never invent a second palette; brand swaps retint but never reshape; flat surfaces by default; visual polish never changes behavior.

### 02 Stylesheet architecture and mandatory styling policy

Keep tokens and generic foundations in `packages/theme/src`. The current library owns component recipes, composition and Tailwind source discovery in `packages/ui/src`. Load one foundation per document.

#### Styling policy (mandatory)

All component and page styling MUST use Tailwind CSS utilities and existing design tokens by default.

1. Prefer Tailwind utilities for layouts, spacing, typography, colors, responsive behavior, hover states, transitions and animations.
2. Do NOT create CSS files, CSS modules, styled-jsx or custom CSS classes when Tailwind can achieve the same result.
3. Custom CSS is allowed ONLY when Tailwind cannot reasonably implement the required behavior.
4. Exceptions include global resets, theme definitions, design tokens, font declarations, unavoidable third-party overrides and unsupported CSS behavior.
5. Before introducing CSS, evaluate Tailwind utilities, variants, arbitrary values and existing shared components.
6. All colors, spacing, typography, shadows and radii MUST respect existing theme tokens.
7. Do not introduce hardcoded colors or duplicate Tailwind utilities in custom CSS.
8. Document the technical justification for every new CSS exception.
9. When modifying existing components, prefer migrating component-specific CSS to Tailwind where practical. Existing CSS does not require immediate removal.
10. Prefer Tailwind transitions and animations. Use Framer Motion when more advanced interaction or animation orchestration is required.

These rules apply to all apps, packages, shared components, page builders and Storybook examples.

Two stacks share one component library. **Foundation** is the token + Tailwind layer (`data-theme`, `data-mode`, `data-brand`, appearance). **Portfolio** is the RGB palette model for published pages (`data-portfolio-theme`, section frames, site chrome). Storybook and token-only hosts load foundation only so toolbar brands are not overridden by portfolio remaps.

#### Entry points

| Import | Loads |
| --- | --- |
| `@shared/ui/foundation.css` | [Current UI entry](packages/ui/src/styles/foundation.css) for Storybook on port 6006 and standalone hosts. Loads the shared theme and scans the UI source. |
| `@shared/theme/foundation.css` | [Shared foundation](packages/theme/src/foundation.css) for the shared packages. Includes tokens, Tailwind utilities, RGB adapters and sidebar styles. |

Load one UI foundation per document. Hosts can also opt into [document defaults](packages/theme/src/foundation/document.css).

#### Repository layout

```tree
packages/ui/src/
  styles/foundation.css   Shared theme import and UI source discovery
  theme/theme-scope/      Local appearance overrides
  chat/                   Chat components and motion
  sections/               Section primitives and compositions
packages/theme/src/
  tokens/                 Primitives, palettes, preferences and utilities
  foundation/             Browser, document, sidebar and RGB rules
  foundation.css          Shared entry point
```

Keep component styles beside their React source. Use [ThemeScope](packages/ui/src/theme/theme-scope/ThemeScope.tsx) for local overrides.

#### Where to edit

| Change | File |
| --- | --- |
| New brand or mode token | [Color primitives](packages/theme/src/tokens/color/primitives.css) and [modes](packages/theme/src/tokens/color/modes.css) |
| Appearance | [Shadows](packages/theme/src/tokens/appearance/shadow.css), [radius](packages/theme/src/tokens/appearance/radius.css), [borders](packages/theme/src/tokens/appearance/border.css), [surfaces](packages/theme/src/tokens/appearance/surface.css), [fonts](packages/theme/src/tokens/appearance/font.css) and [timing](packages/theme/src/tokens/appearance/timing.css) |
| Sizing | [Spacing](packages/theme/src/tokens/sizing/spacing.css), [utilities](packages/theme/src/tokens/sizing/spacing-utilities.css) and [containers](packages/theme/src/tokens/sizing/containers.css) |
| Opt-in effects | [Intensity](packages/theme/src/tokens/effects/intensity.css), [presets](packages/theme/src/tokens/effects/presets.css) and [recipes](packages/theme/src/tokens/effects/index.css) |
| Shadcn semantic token | `packages/theme/src/tokens/color/palettes.css` |
| Document defaults | `packages/theme/src/foundation/document.css` |
| Section layout | [Section](packages/ui/src/sections/section/Section.tsx) |
| Site header or nav | [Header](packages/ui/src/layout/header/Header.tsx) and [navigation](packages/ui/CATALOG.md#navigation) |

Platform and portfolio colors share semantic roles. Use [platform primitives](packages/theme/src/tokens/color/platform.css) for Platform-specific values. Published portfolio accent pairs and defaults come from `@shared/types/portfolio/themes`. Preserve the existing portfolio adapter when working on those consumers.

## Colors

### 03 Theme and token foundations

#### Surface shadows

Use `shadow-sm` as the minimum resting shadow for cards, dialogs, menu surfaces, navigation buttons, palette tiles and other interactive controls. Preserve larger elevations and focus rings. The shared [surface styles](packages/theme/src/foundation/surfaces.css) follow the active shadow strength, including the user’s None setting.

#### Color pickers

Use [ColorPicker](packages/ui/src/theme/color-picker/ColorPicker.tsx) from `@shared/ui/color-picker` for the brand or companion swatches shown in Appearance. Default clears the override. Brand swatches follow the preview mode. Use [PalettePicker](packages/ui/src/theme/palette-picker/PalettePicker.tsx) from `@shared/ui/palette-picker` for preview tiles with a type sample and accent dot. The theme variant also previews the preset’s corners and shadow. Use the chip or swatch variant for compact choices.

#### Theming pipeline

Personal settings use [the theme store](packages/runtime/src/user/themeStore.ts). The [bootstrap script](packages/runtime/src/storage/themeStorage.ts) applies saved values before paint. Use `appearanceOptions[key]` for the allowed list and `AppearanceValue<typeof key>` for its type. The base settings live in `themeOptions`. The combined list adds intensity and [46 effect overrides](#effects-and-motion-variables).

Use `<ThemeScope theme="paper">` to apply a [theme pack](packages/config/src/theme/presets.ts) to a preview or section. The pack supplies typography, spacing, surfaces, motion and a companion accent. The personal editor saves the theme name and individual edits in local storage. Choosing a new pack clears style edits while keeping color mode and disabled motion. To change only the primary color, use the brand palette.

| Setting | Attribute | Accepted values | Runtime target |
| --- | --- | --- | --- |
| `theme` | `data-theme` | [`appearanceOptions.theme`](packages/config/src/theme/index.ts) | The attribute selects the [palette](packages/theme/src/tokens/color/themes.css). ThemeScope and the personal editor apply the pack's other settings. |
| `mode` | `data-mode` | `light`, `dark` | The mode store resolves the `system` preference before paint. |
| `accent` | `data-accent` | `cyan`, `violet`, `emerald` | Platform accent selection for older settings. |
| `brand` | `data-brand` | `white`, `sand`, `gray`, `slate`, `red`, `orange`, `yellow`, `moss`, `green`, `emerald`, `aqua`, `cyan`, `blue`, `indigo`, `violet`, `magenta`, `pink`, `burgundy`, `graphite`, `copper`, `aurora` | An optional brand sets primary and focus colors on named themes. Published pages use `data-accent`. |
| `companion` | `data-companion` | `white`, `sand`, `gray`, `slate`, `red`, `orange`, `yellow`, `moss`, `green`, `emerald`, `aqua`, `cyan`, `blue`, `indigo`, `violet`, `magenta`, `pink` | `--companion-accent` |
| `portfolio-theme` | `data-portfolio-theme` | `studio`, `paper`, `graphite`, `bloom`, `gloom`, `ink`, `dune`, `harbor` | `--portfolio-*` in [portfolio themes](packages/types/src/portfolio/themes.ts) |
| `gradient` | `data-gradient` | `none`, `subtle`, `vivid` | `--gradient` |
| `font` | `data-font` | `sans`, `serif`, `mono` | `--font-family` and the Studio font override |
| `weight` | `data-weight` | `light`, `normal`, `medium`, `semibold`, `bold` | `--font-weight` |
| `tracking` | `data-tracking` | `normal`, `tight`, `wide` | `--tracking` |
| `font-size` | `data-font-size` | `xs`, `sm`, `base`, `lg`, `xl`, `2xl`, `3xl`, `4xl`, `5xl`, `6xl` | Document root `font-size` |
| `line-height` | `data-line-height` | `none`, `tight`, `snug`, `normal`, `relaxed`, `loose` | Document root `line-height` |
| `scale` | `data-scale` | `small`, `base`, `large`, `90`, `95`, `100`, `105`, `110`, `120` | `--text-scale` and numeric `--scale-factor` |
| `spacing` | `data-spacing` | `compact`, `comfortable`, `spacious` | `--spacing-xs` through `--spacing-3xl` |
| `radius` | `data-radius` | `none`, `square`, `small`, `base`, `moderate`, `rounded`, `pill`, `circle` | `--radius-scale` and radius tokens |
| `container` | `data-container-size` | `small`, `medium`, `large` | `--container-*` |
| `border` | `data-border` | `none`, `thin`, `base`, `thick`, `moderate` | `--border-width` and `--border-style` |
| `shadow` | `data-shadow` | `none`, `soft`, `medium`, `strong` | `--shadow-level` and [elevation](#elevation--depth) |
| `blur` | `data-blur` | `none`, `soft`, `medium`, `strong`, `extra`, `huge`, `gigantic` | `--blur-level` |
| `opacity` | `data-opacity` | `none`, `soft`, `medium`, `strong` | `--opacity-level` |
| `animation` | `data-animation` | `none`, `smooth`, `bouncy` after normalization. Older preferences also accept `base` and `elastic`. | `--anim-speed`, `--anim-ease`, `--motion-decor` |
| `transition` | `data-transition` | `none`, `base`, `smooth`, `bouncy` after normalization. Older preferences also accept `elastic`. | `--transition-duration`, `--transition-ease`, `--motion-scale` |
| `ease` | `data-ease` | `standard`, `emphasized` | `--ease-in-out` |
| `perspective` | `data-perspective` | `flat`, `normal`, `dramatic` | `--perspective` |
| `effect-intensity` | `data-effect-intensity` | `none`, `subtle`, `balanced`, `expressive` | [Effect presets](#effects-and-motion-variables). Balanced is the default. |

Use the theme, mode and brand props on [ThemeScope](packages/ui/src/theme/theme-scope/ThemeScope.tsx). Use its `appearance` prop for local overrides such as spacing, intensity or glow. The dialog forwards the scope to its portal. Font size and line height use root selectors. The companion and portfolio preferences also need the document provider to apply their variables.

Use `--blur-level` and `--opacity-level` for new components. The [appearance rules](packages/theme/src/tokens/appearance/surface.css) define the blur steps (0, 4, 12, 16, 24, 40 and 64px) and the unitless opacity steps (0, 0.25, 0.5 and 0.75). Preserve the distinct legacy `--blur` and `--opacity` values for existing consumers.

[Preference normalization](packages/runtime/src/storage/themePreferences.ts) keeps older settings usable. Animation maps `base` to `smooth`. Animation and transition map `elastic` to `bouncy`. Border maps `moderate` to `base`. Radius maps `none`, `moderate` and `circle` to `square`, `base` and `pill` respectively. Shadow maps `subtle` to `soft` and `deep` to `strong`. Spacing maps `cozy`, `extra`, `relaxed` and `wide` to `spacious`.

The serif choice (`data-font="serif"`) is Georgia: `--font-serif: Georgia, "Times New Roman", serif` in `tokens/appearance/font.css`. Figma's `font-family` Serif mode shows Source Serif 4 as a stand-in because Georgia is not installed in Figma.

On platform pages (`data-platform="mydevstudio"`), `portfolio/bundle.css` maps the RGB channels to the semantic tokens (`--background`, `--card`, `--primary` …); `tokens/color/tailwind.css` exposes those as Tailwind utilities. Components that read only semantic tokens therefore follow every choice automatically. A component that hardcodes a color breaks all of them.

Tailwind generates utilities only for folders listed with `@source` in `styles/foundation.css`. When code moves to a new folder (for example `apps/my-dev-studio/src/features`), add the folder there or its classes silently disappear. The agent-facing guide is the [theming reference](.agents/skills/mydevstudio-product-direction/references/theming.md).

#### Reference palette

The component theme defaults to a light gray scale. Brand color is a swap, not a second system. The product default brand is cyan. Red is the accent used for a single contrast mark, such as the hero period. Shared form validation uses `--destructive-text` (`text-destructive-text`), a mix of 65% `--destructive` and 35% `--foreground` in sRGB. Use `--destructive` for accents such as invalid borders and tints.

| Token                     | Value     | Use                                           |
| ------------------------- | --------- | --------------------------------------------- |
| `{colors.canvas}`         | `#ffffff` | Page background                               |
| `{colors.ink}`            | `#0a0a0a` | Primary text and primary buttons              |
| `{colors.surface}`        | `#f9f9f9` | Cards                                         |
| `{colors.muted}`          | `#595959` | Secondary text                                |
| `{colors.primary}`        | `#0a0a0a` | Default button, badge, selection              |
| `{colors.on-primary}`     | `#ffffff` | Text on primary                               |
| `{colors.secondary}`      | `#151515` | Secondary button                              |
| `{colors.destructive}`    | `#a94139` | Destructive and validation text (White Light) |
| `{colors.hairline}`       | 14% ink   | Soft borders on cards, fields, and menus      |
| `{colors.ring}`           | `#595959` | Focus ring                                    |
| `{colors.accent}`         | `#67d8e7` | Published-page accent on the dark canvas      |
| `{colors.accent-light}`   | `#0d6e84` | Same accent when the published page is light  |
| `{colors.canvas-studio}`  | `#090f1a` | Published page background                     |
| `{colors.surface-studio}` | `#101929` | Published cards and header surface            |
| `{colors.ink-studio}`     | `#eaf1f9` | Published body text                           |

Sixteen brand ramps exist (sand, gray, slate, red, orange, yellow, moss, green, emerald, aqua, cyan, blue, indigo, violet, magenta, pink). Each ramp runs from step 100 (darkest) to 1200 (lightest), with 15%, 30%, and 50% mixes of step 600. Without an interface theme, switching `data-brand` retints the entire palette. It does not change radii, type, or spacing.

Each interface theme supplies Light and Dark colors. Published pages pair `data-mode` with `data-portfolio-theme` independently of the interface theme.

#### Platform palette

Platform pages use this palette, in Dark by default. The source is `packages/theme/src/tokens`.

| Role                     | Dark      | Light     |
| ------------------------ | --------- | --------- |
| Background               | `#0b111b` | `#f6f8fb` |
| Text                     | `#edf3fa` | `#192a3d` |
| Card                     | `#0d1420` | `#ffffff` |
| Popover                  | `#121b29` | `#ffffff` |
| Primary                  | `#76e0eb` | `#0d6e84` |
| Text on primary          | `#0a212c` | `#f6f8fb` |
| Secondary and muted fill | `#121b29` | `#ecf2f8` |
| Muted text               | `#9aaabd` | `#536981` |
| Accent fill              | `#192a35` | `#ecf2f8` |
| Destructive              | `#ff9499` | `#a82438` |
| Focus ring               | `#7be5ef` | `#0d6e84` |
| Border                   | `#202d3b` | `#cfdce7` |

#### Roles that differ from the ramp default

These come from the Figma Palette Pilot reconciliation. The source is `packages/theme/src/tokens/color/palettes.css`.

| Palette       | Roles                            | Value                          |
| ------------- | -------------------------------- | ------------------------------ |
| Emerald Light | primary, focus ring / muted text | step 400 `#0c6551` / `#0b765c` |
| Violet Light  | primary, focus ring, muted text  | step 400 `#7d04e4`             |
| Slate Light   | primary, focus ring, muted text  | step 400 `#52586f`             |
| White Light   | muted text, focus ring           | gray 400 `#595959`             |
| White Dark    | accent foreground                | gray 200 `#151515`             |

The 12 light palettes without a Figma mode (Aqua, Blue, Cyan, Gray, Green, Indigo, Magenta, Moss, Orange, Pink, Red, Yellow) use step 400 for primary, focus ring and muted text. Studio Light uses cyan 400 for muted text and focus ring. These values are in code only. `--info` fills take `--info-foreground`, which is black.

Filled danger buttons read `--button-danger-fill` and `--button-danger-text`. White and the other standard Light brand palettes use `#a82438` under white text, because white on red-600 is below 4.5:1.

| White palette role                     | Light     | Dark      |
| -------------------------------------- | --------- | --------- |
| `--destructive-text` (validation text) | `#a94139` | `#f15d5e` |
| `--destructive` (raw danger color)     | `#ff5f53` | `#e90507` |
| `--button-danger-fill`                 | `#a82438` | `#ff9499` |
| `--button-danger-text`                 | `#ffffff` | `#0b111b` |

The Figma White brand variables match the validation text and filled danger button colors above. **Known gap.** The destructive `Typography` variant and some legacy text styles still read the raw `--destructive` token, so they can render `#ff5f53` in White Light.

Gradients have two shared recipes in `tokens/appearance/surface.css`, set with `data-gradient` and matched by the Figma paint styles of the same name: **Subtle** runs 180° from primary to secondary, and **Vivid** runs 120° through accent, primary and secondary. Appearance thumbnails preview these recipes.

Figma covers the Copper, Platform, Violet, Emerald, Sand, Slate, Graphite, White and Aurora palettes. The other 14 exist only in source and are not approved designs. See the [foundation register](docs/designs/ui-foundations.md#open-gaps) for sampled contrast results and remaining Figma gaps.

#### Platform backdrop

MyDevStudio platform pages start with the Platform palette in dark mode. Saved viewer preferences take precedence. Published websites and app pages keep their existing appearance defaults.

Platform controls use a distinct focus ring and popover surface in Dark. Input borders use the Platform palette with more contrast than the decorative borders. Success and warning retain their green and orange fills across brands. Use the paired foreground on filled controls and the status text tokens on plain or tinted surfaces.

Use `gradient="platform"` on `Background` for the radial glow and add `effect="milky-way"` when a surface needs the static dot field and orbit artwork. See the [Background implementation](packages/ui/src/layout/background/Background.tsx).

## Typography

### 04 Typography, spacing, shapes and elevation

Component and body type is Geist, loaded by the app root layout as `--font-geist-sans`. Eyebrows and code use `font-mono` (`--font-mono`). Storybook points it at Geist Mono; the Studio app uses the default monospace stack and loads Geist Mono as `--font-geist-mono` for monospace accents. Inter is not loaded.

| Style | Size | Weight | Line height | Tracking | Use |
| --- | --- | --- | --- | --- | --- |
| `{typography.display}` | 36px | 700 | 1.25 | -0.025em | `Typography` h1 |
| `{typography.h2}` | 30px | 700 | 1.25 | -0.025em | h2 |
| `{typography.h3}` | 24px | 600 | 1.25 | -0.025em | h3 |
| `{typography.h4}` | 20px | 600 | 1.25 | -0.025em | h4 |
| `{typography.lead}` | 18px | 500 | 1.625 | 0 | Lead |
| `{typography.body}` | 16px | 400 | 1.625 | 0 | Body |
| `{typography.body-sm}` | 14px | 400 | 1.625 | 0 | Small body |
| `{typography.button}` | 14px | 500 | 1.25 | 0 | Buttons |
| `{typography.caption}` | 12px | 400 | 1.5 | 0 | Captions, badges |
| `{typography.eyebrow}` | 11px | 500 | 1.6 | 0.15em | Section labels, uppercase |
| `{typography.code}` | 14px | 400 | 1.5 | 0 | Inline code on `{colors.muted}` surface |

The type scale is multiplied by `--text-scale` (default 1): 12, 14, 15, 16, 18, 19, 20, 24, and 30px. The 11px eyebrow and 36px display sizes are fixed and are not multiplied. Section body copy uses `text-body` (`--text-body`, 15px); item titles use `text-item` (`--text-item`, 19px). Both follow the existing Small/Base/Large scale.

`SectionHeading` separates semantic `level` (1/2/3) from visual `variant`. The default `standard` uses `text-section`, capped at 42px (`clamp(27px, 3vw, 42px)`). Approved editorial display headings are opt-in: `display-sm` caps at 52px, `display` at 60px, and `display-lg` at 64px. These viewport clamps do not multiply by the body text scale. Preserve intermediate approved Figma display sizes as art direction; they are not standard section headings or a claim that every composition ships in React. Published portfolio hero titles have their own `clamp(54px, 7vw, 110px)`, weight 600, and tracking `-0.07em` (other portfolio types use smaller clamps; see [PortfolioLayout](packages/pageforge/src/editor/portfolio/PortfolioLayout.tsx)).

In `@shared/ui`, `layout="responsive"` picks the Figma mobile, desktop or wide size from the width of the heading's own column. The `theme-accent` second line, and the PageHeading `cinematic` and `standard-accent` accent lines, fade from the text colour into the theme colour; `landing` uses a solid mix of the two.

The shared Figma masters are [SectionHeading](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=117-332) and [Button](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=118-1103). Button labels use Geist with linked `Code/Button/Medium` or `Code/Button/SemiBold` styles and `font/sans` + `text/sm` bindings. Portfolio display font overrides remain separate.

## Layout

### Spacing

Comfortable is the default. The appearance controls offer Compact, Comfortable, and Spacious. These presets adjust semantic padding and gaps. The 4px Tailwind unit stays fixed so controls and icons keep their intended dimensions.

| Token           | Compact | Comfortable | Spacious |
| --------------- | ------- | ----------- | -------- |
| `{spacing.xs}`  | 2px     | 4px         | 6px      |
| `{spacing.s}`   | 4px     | 8px         | 10px     |
| `{spacing.sm}`  | 8px     | 12px        | 16px     |
| `{spacing.md}`  | 12px    | 16px        | 20px     |
| `{spacing.lg}`  | 16px    | 24px        | 28px     |
| `{spacing.xl}`  | 24px    | 32px        | 40px     |
| `{spacing.2xl}` | 32px    | 48px        | 56px     |
| `{spacing.3xl}` | 48px    | 64px        | 72px     |

The Figma binding `spacing/section-gutter-compact` maps to `--spacing-section-gutter-compact` at 1rem, 1.25rem and 1.5rem (16/20/24px at the default root size). Keep `spacing/lg` on the [Compact Section](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2540-1414).

Saved Relaxed, Cozy, Wide, and Extra preferences resolve to Spacious.

Fixed 40px spacing uses Tailwind's existing ten-unit step (`spacing/10` in Figma, `--spacing-10 = 10 × --spacing` in code). It remains 40px across density modes. Use `spacing/xl` for density-aware 24/32/40px spacing; do not bind a fixed Comfortable 40px padding to its 32px default. Invariant pill rounding uses the existing `--radius-full: 9999px`, mapped to `radius/full` in every Figma radius mode.

Published portfolios ([PortfolioLayout](packages/pageforge/src/editor/portfolio/PortfolioLayout.tsx)) are at most 1440px wide with 56px side padding (28px below 900px, 20px below 600px). Standard published `.folio-section` blocks use 56px vertical padding (38px below 600px). See [Published page chrome](#published-page-chrome) for heading and layout variants.

Disclosure indicators stay 44px and carousel controls 48px at every density.

## Elevation & Depth

Surfaces are mostly flat. `lg` is the usual maximum; only floating navigation and the lightbox use `xl`.

| Token | Offset Y | Blur | Light | Dark | Use |
| --- | --- | --- | --- | --- | --- |
| `xs` | 0.5px | 1px | 6% | 25% | Small chrome |
| `sm` | 1px | 3px | 7.5% | 31.25% | Tags, chips, folder tabs, logo tiles, table frames |
| `md` | 2px | 4px | 8% | 33.3% | Cards, carousel items, avatar, alert, select, inline toast |
| `lg` | 5px | 10px | 12% | 50% | Dialogs, elevated and glass cards, media, menus, tooltips, pickers, floating toast |
| `xl` | 8px | 16px | 16% | 66.7% | Floating navigation panels, lightbox |
| `2xl` | 16px | 32px | 20% | 83.3% | Not used |

The percentages are Soft opacity. Values live in the [shadow recipes](packages/theme/src/tokens/appearance/shadow.css).

| Setting | Values | Sets |
| --- | --- | --- |
| `data-shadow` | none, soft (default), medium, strong | `--shadow-level` (0, 1, 2, 3), which multiplies opacity |
| `--elevation-color` | Light: black. Dark: 32% brand, 68% black | Shadow tint |

Put one shadow on the outer surface and keep nested frames flat.

### Surfaces and states

| Element | Treatment |
| --- | --- |
| Default card | `shadow-md`, 1px inside border at 75% |
| Glass card | `shadow-lg`, 24px backdrop blur |
| Published card | `0 6px 26px rgb(0 0 0 / 0.05)` |
| Site header | Floating glass: 65% card fill, `backdrop-blur-2xl`, hairline, soft shadow |
| Dialog | Card fill, 145° primary-to-card gradient, hairline, `{rounded.2xl}`, `p-lg`, `shadow-lg` |
| Field | Background fill, `shadow-sm` and `{rounded.md}` by default. Portfolio fields use card fill and `{rounded.2xl}`. |
| Focus | Buttons use a 2px outline. Fields use `ring-2 ring-ring` and `border-ring`. Both use the `ring` color. |
| Published focus | 2px `{colors.accent}` outline, 4px offset |
| Disabled | Muted fill and text. Published pages fade to 48% |

### Scrollbars

Every scrolling area gets a thin, trackless scrollbar tinted from `--foreground` ([base styles](packages/theme/src/tokens/base.css)). Hide one with `[scrollbar-width:none]`.

### Motion

| Motion | Timing | Detail |
| --- | --- | --- |
| Card hover | 150ms card transition | Static cards have no interaction-driven lift. `interaction="lift"` adds a theme-controlled lift, stronger hover border and `shadow-lg`. |
| Card hover glow | 150ms | Primary at 20%, 16px blur. Off with reduced motion or None shadows |
| Dialog open | 200ms | Fade and scale from 95% |
| Tabs indicator | 150ms | `--transition-fast` |
| Button lift and sweep | 200–400ms | `--transition-base`, `--transition-smooth` |
| Media crop | 200ms ease-out | Scale to 1.06 |
| Card entrance | 300–400ms | 8px reveal |
| Card float and pulse | 2s loop | −12px, or 0.55 opacity |
| Animated background | 3s | `--primary` at 18% and 10% |

Ambient artwork reads `--motion-decor` and functional motion reads `--motion-scale`. Reduced motion sets both to zero.

| Token                 | Value                          |
| --------------------- | ------------------------------ |
| `--transition-fast`   | 150ms                          |
| `--transition-base`   | 200ms                          |
| `--transition-medium` | 300ms                          |
| `--transition-smooth` | 400ms                          |
| `--transition-slow`   | 500ms                          |
| `--ease-in-out`       | `cubic-bezier(0.4, 0, 0.2, 1)` |

| Attribute | Values | Sets |
| --- | --- | --- |
| `data-transition` | none, base, smooth, bouncy | `--transition-duration`, `--transition-ease`, `--motion-scale` |
| `data-animation` | none, smooth, bouncy (after [normalization](packages/runtime/src/storage/themePreferences.ts)) | `--anim-speed`, `--anim-ease`, `--motion-decor` |
| `data-ease` | standard, emphasized | `--ease-in-out` |
| `data-perspective` | flat (300px), normal (800px), dramatic (1200px) | `--perspective` |

### Effects and motion variables

Sources: [effect presets and recipes](packages/theme/src/tokens/effects/index.css) and [motion inputs](packages/theme/src/tokens/motion.css). Live values: [Effects Showcase](http://localhost:6006/?path=/story/ui-effects-effects-showcase--default).

| To set | Write |
| --- | --- |
| A preset for a scope | `data-effect-intensity`: none, subtle, balanced (default), expressive |
| One value | `data-effect-glow-blur="14px"`; it wins over the preset and is inherited |
| A recipe | An attribute from the table below, on the element |
| Card and Background | `material`, `borderEffect`, `lighting`, `effect`, `composition` props |
| Headings | `textEffect="gradient"` on `SectionHeading` and `PageHeading` |
| Scrolling | `Background` props `reveal`, `parallax`, `scrollProgress`, `scrollToTop`, `scrollButton` |
| Between sections | Place [Marquee](http://localhost:6006/?path=/story/ui-effects-marquee--default) from `@shared/ui/marquee` between two section frames. Use `plain` for inherited styling, `tinted` for a subtle break or `ribbon` for a brand band. Choose `direction`, `duration` in seconds and `fadeEdges`. Keep the pause control and use children without IDs because the loop repeats them. |
| A saved preference | [Lists](packages/config/src/theme/index.ts) in `@shared/config/theme`, editor in `@shared/ui/appearance` |

| Recipe attribute | Values |
| --- | --- |
| `data-material` | glass, frosted, translucent, metallic, iridescent, floating |
| `data-border-effect` | gradient, beam, reflective, shine |
| `data-effect-border` | shimmer, on a positioned surface. Set `--motion-border-outset` to its border width to align the shimmer with the outside edge. |
| `data-elevation` | ambient, directional, inset, glow |
| `data-lighting` | ambient, directional, accent, edge |
| `data-fill` | gradient |
| `data-mask` | fade-right, fade-bottom, feathered, clip, diagonal, radial-reveal |
| `data-background-effect` | aurora, mesh, orbs, grid, spotlight, waves, grain, milky-way, platform, login-orbit |
| `data-background-image` | topo, constellation, triangles, circuit, rings, blobs |
| `data-text-effect` | gradient, word-in |
| `data-hover` | lift |
| `data-pointer` | magnetic, tilt |

The tables below list each preset. Swap the leading `data-` for `--` to get the CSS variable. Durations take `ms` or `s`; unitless numbers stay unitless.

#### Glow

| Attribute | None | Subtle | Balanced | Expressive |
| --- | --- | --- | --- | --- |
| `data-effect-glow-color` | `var(--primary)` | `var(--primary)` | `var(--primary)` | `var(--primary)` |
| `data-effect-glow-opacity` | `0%` | `15%` | `40%` | `75%` |
| `data-effect-glow-blur` | `0px` | `8px` | `20px` | `38px` |
| `data-effect-glow-spread` | `0px` | `0px` | `0px` | `2px` |

#### Ambient shadow

| Attribute                            | None  | Subtle | Balanced | Expressive |
| ------------------------------------ | ----- | ------ | -------- | ---------- |
| `data-effect-ambient-shadow-opacity` | `0%`  | `8%`   | `13%`    | `20%`      |
| `data-effect-ambient-shadow-blur`    | `0px` | `18px` | `45px`   | `60px`     |
| `data-effect-ambient-shadow-y`       | `0px` | `6px`  | `20px`   | `28px`     |
| `data-effect-ambient-shadow-spread`  | `0px` | `-3px` | `-8px`   | `-12px`    |

The color is `--foreground` mixed with transparent at the shadow opacity.

#### Materials

| Attribute                          | None  | Subtle | Balanced | Expressive |
| ---------------------------------- | ----- | ------ | -------- | ---------- |
| `data-effect-glass-opacity`        | `0%`  | `20%`  | `30%`    | `45%`      |
| `data-effect-frosted-opacity`      | `0%`  | `45%`  | `68%`    | `82%`      |
| `data-effect-translucent-opacity`  | `0%`  | `25%`  | `40%`    | `55%`      |
| `data-effect-glass-blur`           | `0px` | `4px`  | `12px`   | `24px`     |
| `data-effect-frosted-blur`         | `0px` | `12px` | `16px`   | `40px`     |
| `data-effect-glass-border-opacity` | `0%`  | `20%`  | `40%`    | `60%`      |

#### Gradient, border and pattern

| Attribute                      | None     | Subtle   | Balanced | Expressive |
| ------------------------------ | -------- | -------- | -------- | ---------- |
| `data-effect-gradient-angle`   | `135deg` | `135deg` | `135deg` | `135deg`   |
| `data-effect-gradient-opacity` | `0%`     | `55%`    | `100%`   | `100%`     |
| `data-effect-border-width`     | `0px`    | `1px`    | `2px`    | `3px`      |
| `data-effect-beam-width`       | `0px`    | `2px`    | `3px`    | `3px`      |
| `data-effect-beam-intensity`   | `0%`     | `55%`    | `100%`   | `100%`     |
| `data-effect-shine-opacity`    | `0%`     | `55%`    | `100%`   | `100%`     |
| `data-effect-pattern-size`     | `24px`   | `16px`   | `24px`   | `32px`     |
| `data-effect-pattern-gap`      | `22px`   | `32px`   | `22px`   | `16px`     |
| `data-effect-pattern-opacity`  | `0%`     | `15%`    | `32%`    | `50%`      |
| `data-effect-mask-size`        | `100%`   | `85%`    | `65%`    | `55%`      |
| `data-effect-mask-position`    | `50%`    | `50%`    | `50%`    | `50%`      |
| `data-effect-mask-feather`     | `0%`     | `20%`    | `35%`    | `55%`      |

#### Motion settings

| Attribute | None | Subtle | Balanced | Expressive |
| --- | --- | --- | --- | --- |
| `data-effect-motion-duration` | `0ms` | `150ms` | `300ms` | `500ms` |
| `data-effect-motion-easing` | `linear` | `cubic-bezier(0.4, 0, 0.2, 1)` | `cubic-bezier(0.4, 0, 0.2, 1)` | `cubic-bezier(0.34, 1.56, 0.64, 1)` |
| `data-effect-motion-delay` | `0ms` | `0ms` | `60ms` | `100ms` |
| `data-effect-motion-stagger` | `0ms` | `40ms` | `80ms` | `120ms` |
| `data-effect-motion-translate` | `0px` | `2px` | `6px` | `12px` |
| `data-effect-motion-scale` | `1` | `1.01` | `1.03` | `1.06` |
| `data-effect-motion-rotate` | `0deg` | `1deg` | `3deg` | `6deg` |
| `data-effect-motion-tilt` | `0deg` | `3deg` | `8deg` | `12deg` |
| `data-effect-motion-perspective` | `800px` | `800px` | `800px` | `800px` |
| `data-effect-parallax-speed` | `0` | `0.12` | `0.25` | `0.4` |
| `data-effect-reveal-distance` | `0px` | `12px` | `24px` | `40px` |
| `data-effect-spring-stiffness` | `180` | `220` | `180` | `140` |
| `data-effect-spring-damping` | `22` | `28` | `22` | `14` |
| `data-effect-spring-mass` | `1` | `1` | `1` | `1` |

#### Motion accessibility

| Attribute                           | Full motion | Reduced motion | Touch |
| ----------------------------------- | ----------- | -------------- | ----- |
| `data-effect-allow-motion`          | `1`         | `0`            | `1`   |
| `data-effect-allow-parallax`        | `1`         | `0`            | `1`   |
| `data-effect-allow-pointer-effects` | `1`         | `0`            | `0`   |
| `data-effect-allow-continuous`      | `0`         | `0`            | `0`   |
| `data-effect-duration-multiplier`   | `1`         | `0`            | `1`   |
| `data-effect-distance-multiplier`   | `1`         | `0`            | `1`   |

Reduced motion, `data-transition="none"` or `data-animation="none"` stops motion, including nested opt-ins. Continuous effects need `data-effect-allow-continuous="1"` and a pause control.

#### Shared recipe values

These come from the preset and have no saved setting.

| CSS variable                  | None                        | Subtle | Balanced | Expressive |
| ----------------------------- | --------------------------- | ------ | -------- | ---------- |
| `--effect-glass-color`        | `var(--card)`               | same   | same     | same       |
| `--effect-glass-border-color` | `var(--border)`             | same   | same     | same       |
| `--effect-gradient-start`     | `var(--primary)`            | same   | same     | same       |
| `--effect-gradient-end`       | `var(--accent)`             | same   | same     | same       |
| `--effect-beam-duration`      | 4s                          | 6s     | 4s       | 3s         |
| `--effect-beam-track-opacity` | 0%                          | 10%    | 18%      | 24%        |
| `--effect-beam-rest-angle`    | 220deg                      | 220deg | 220deg   | 220deg     |
| `--effect-shine-color`        | `var(--primary-foreground)` | same   | same     | same       |
| `--effect-shine-angle`        | 105deg                      | 105deg | 105deg   | 105deg     |
| `--effect-shine-strength`     | 0%                          | 36%    | 36%      | 36%        |
| `--effect-shine-duration`     | 1.1s                        | 1.1s   | 1.1s     | 1.1s       |
| `--effect-shine-easing`       | `var(--ease-out-expo)`      | same   | same     | same       |
| `--effect-reflective-opacity` | 0%                          | 55%    | 100%     | 100%       |
| `--effect-iridescent-angle`   | 120deg                      | 120deg | 120deg   | 120deg     |

## Shapes

Figma `radius/lg` and `radius/xl` map to `var(--radius-lg)` and `var(--radius-xl)`. In Base mode they are 8px and 12px, the same as `rounded-lg` and `rounded-xl`, and `data-radius` scales both. Published portfolios set them to the owner's portfolio radius. The following utility scale is multiplied by `--radius-scale` (default 1). Controls stay small. Cards are the roundest component surface.

| Token | Value | Use |
| --- | --- | --- |
| `{rounded.xs}` | 2px | Smallest chrome |
| `{rounded.sm}` | 4px | Tight chrome |
| `{rounded.md}` | 6px | Standard inputs, `presentation="icon"`, compact `sm`/`xs` and `icon-sm`/`icon-xs` |
| `{rounded.lg}` | 8px | Compact `default`, `lg`, `icon` and `icon-lg` buttons. Studio buttons use this token too. |
| `{rounded.xl}` | 12px | Cards |
| `{rounded.2xl}` | 16px | Dialogs, portfolio fields, large shells |
| `{rounded.pill}` | 9999px | Badges, dialog close, theme toggle, status dot |

Published chrome includes fixed 10px navigation and language triggers. Studio buttons use `rounded-lg`, which follows the active radius token, including portfolio theme overrides.

## Components

### 05 Shared UI component contracts

The recipes below are the pieces that define the look, in the same sense as Airbnb's search bar, listing card, and primary button. Controls, sections, editors, and chat surfaces from `packages/ui` are listed in [the UI catalog](packages/ui/CATALOG.md). Visual rules stay here. The catalog is the inventory. Package catalogs are generated with `pnpm generate:catalogs`; edit `catalog.template.md` for written guidance and run `pnpm check:catalogs` to verify the outputs.

#### Toggle controls

Use `@shared/ui/toggle` for one on/off button. Choose the icon or label presentation. A pressed toggle has a light brand tint and border. Use `ToggleGroup` and `ToggleGroupItem` from `@shared/ui/toggle-group` for single or multiple choices. A single group allows clearing the selected option.

Use `@shared/ui/segmented-control` when one choice must remain selected. Arrow keys select the adjacent segment and the raised indicator follows it. In the toggle-group presentation, arrows move focus and Space or Enter selects the button.

#### Button

`packages/ui/src/actions/button`

Use `Button` from `@shared/ui/button`. The default is `variant="primary" size="md"`, a 46px primary action. Primary and subtle use the larger sizes. Use `variant="default"` for a 32px filled control, or choose `secondary`, `outline`, `ghost`, `text`, `destructive` or `link`. Set `appearance`, `effect` and `motion` directly on Button. Classic appearance and no decorative motion or effect are the defaults.

Compact sizes include `xs` (24px), `sm` (28px), `md` (32px), `lg` (36px) and `xl` (40px). The square icon sizes are `icon-xs` (24px), `icon-sm` (28px), `icon` (32px) and `icon-lg` (36px). See [button styles](packages/ui/src/actions/button/styles.ts) for hover, focus and disabled states.

#### Link

Use `Link` from `@shared/ui/link` for text destinations. Links inherit the surrounding type size. Default and muted links keep their underline in body copy. Plain links suit standalone navigation and underline on hover. All variants show a visible keyboard focus outline. Use `showExternalIcon` when an external destination needs a visual cue. See the [Link component source](packages/ui/src/navigation/link/Link.tsx).

#### Icon button

Use `Button` with `presentation="icon"` and a descriptive `aria-label`. The square sizes are 24px (`xs`), 28px (`sm`), 36px (default) and 40px (`lg`). All use `rounded-md`. The `default` variant uses `bg-primary` and `text-primary-foreground`. Use `outline` for a border and background fill, or `ghost` for a transparent button at rest.

#### Icons & quick actions

Use Lucide icons through `@shared/ui/icons`, which re-exports `lucide-react`. Do not create a separate icon registry or duplicate existing icons.

Icons follow text color by default. Choose `inherit`, `primary`, `foreground` or `muted` with `data-icon-color`, the provider's `defaultIconColor` or a local `ThemeScope` appearance override. Saved choices take precedence over the provider default. Buttons and links retain their text color. Explicit Lucide colors and icon utility classes take priority. Try the [icon playground](http://localhost:6006/?path=/story/ui-icons--provider-settings) to compare size and stroke settings.

[Figma icon reference](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3144-3738)

Prefer shared `IconButton` or Button's icon-only variants for recognizable, compact actions.

| Action                 | Preferred icon |
| ---------------------- | -------------- |
| Send message           | ArrowUp        |
| Submit input           | ArrowRight     |
| Clear / Close / Cancel | X              |
| Add                    | Plus           |
| Confirm                | Check          |
| Edit                   | Pencil         |
| Delete                 | Trash2         |
| Search                 | Search         |
| Stop generation        | Square         |
| Retry / Refresh        | RefreshCw      |
| More actions           | Ellipsis       |
| Copy                   | Copy           |
| Download               | Download       |
| Upload                 | Upload         |
| Reorder                | GripVertical   |

**Rules:**

- Check existing shared components and Lucide exports before creating any action control.
- Prefer icon-only actions in inputs, composers, toolbars, cards, editors, headers and compact layouts.
- Use text or icon-and-text buttons when the action is ambiguous or represents an important workflow decision.
- Provide accessible names and tooltips for icon-only actions.
- Preserve semantic colors, sizing, disabled, hover, focus, pressed and loading states.
- Use existing theme tokens and shared component variants.
- Match the approved Figma icon and interaction behavior.
- Do not use custom SVGs when an appropriate Lucide icon exists.
- Review action consistency across Light and Dark themes and desktop and mobile layouts.

#### Badge

[Badge](packages/ui/src/feedback/badge/Badge.tsx) from `@shared/ui/badge` is a non-interactive pill. Use `default` for primary emphasis, `secondary` for muted emphasis or `destructive` for danger. The other variants are `outline`, `ghost` and `link`. Pair color with a meaningful label.

#### Card

Use [Card](packages/ui/src/cards/card/Card.tsx) from `@shared/ui/card`. Select a surface with `type`. The default `stack` layout uses `p-md` and `gap-md`. `SectionCard` uses the same surface with optional title and description slots.

| `type`     | Surface                             | Shadow      |
| ---------- | ----------------------------------- | ----------- |
| `default`  | Card fill and 75% border            | `shadow-md` |
| `elevated` | Solid lead panel                    | `shadow-lg` |
| `glass`    | Translucent fill and backdrop blur  | `shadow-lg` |
| `gradient` | Primary through card to accent      | `shadow-md` |
| `subtle`   | Muted fill with a softer border     | `shadow-md` |
| `ghost`    | Transparent fill and border         | None        |
| `outline`  | Transparent fill and visible border | `shadow-md` |

`interaction` defaults to `static`, which adds no movement. Opt in to `lift` for actionable cards. It applies the theme's lift recipe on hover or keyboard focus, strengthens the border on fine-pointer hover and uses `shadow-lg` on hover or keyboard focus. `appearance` can override the fill and border. The `none` appearance removes the shadow. Compare [Default](http://localhost:6006/?path=/story/ui-cards-card--default) and [Elevated](http://localhost:6006/?path=/story/ui-cards-card--elevated) in both themes.

#### Input and textarea

`packages/ui/src/forms/input` and `packages/ui/src/forms/textarea`

Use `<Input textarea rows={3} />` to show three lines and scroll when the text exceeds them. Omit `rows` to let the styled field grow with its content.

Single-line fields are 36px by default, 44px with `density="comfortable"`, and 59px with `size="lg"`. The default field uses `rounded-md` (6px at Base). The portfolio size uses `bg-card` and `rounded-2xl`. Styled fields have `shadow-sm` and a muted-foreground border at rest. Keyboard focus applies `ring-2 ring-ring` and `border-ring`. Invalid fields use a destructive border and a 2px destructive ring at 20% opacity. Disabled fields use 50% opacity. Textarea grows from a 64px minimum, or 107px for the portfolio size.

Styled Input accepts a decorative `leadingIcon`. It uses a 16px icon, the muted foreground token and the shared spacing scale. The icon shares the field's height. Header, Appearance and CatalogPicker use [SearchBar](packages/ui/src/navigation/search-bar/SearchBar.tsx) for the search icon. Use the same SearchBar with `layout="wide"` or `layout="compact"` for category filters, reset and live result status.

#### Settings row and file upload

`@shared/ui/settings-row` displays a title with an optional icon and description. Its switch variant keeps the 36 × 20px control beside the copy as text wraps and uses the title as the accessible name.

`@shared/ui/file-upload` pairs a labeled file chooser with a single-line filename and helper or error copy. The consuming form sets file constraints and handles validation and submission.

#### Dialog

`packages/ui/src/overlays/dialog`

The centered panel sits over a 50% black overlay with a small backdrop blur. It uses `bg-card` and a 145° gradient from an 8.5% primary mix to card at the 75% stop, a hairline, `rounded-2xl` (16px at Base), `p-lg` (24px at Comfortable) and `shadow-lg`. The default `md` size caps width at `max-w-lg`. Use `max-w-sm` with `sm` or `max-w-2xl` with `lg`. It fades and scales in over 200ms. The title is 20px semibold and the description is 14px muted. The close control sits `--spacing-md` from the top and right. See [modal styles](packages/ui/src/overlays/modal-styles.ts) and [Dialog](packages/ui/src/overlays/dialog/Dialog.tsx).

#### Typography component

`packages/ui/src/typography`

Use the named variants instead of setting size by hand. `h1`–`h6` map to the table above. `body1` is `{typography.body}`. `body2` and `small` are 14px. `caption` and `overline` are 12px. Overline is uppercase with wide tracking. `code` sits on `{colors.muted}` with `{rounded.sm}` and 6px horizontal padding. Color options are `default`, `muted`, `primary`, `destructive`, `success`, `warning`, and `info`.

#### Layout

`packages/ui/src/layout/flex`

`Flex` is the layout primitive. Direction, gap, and alignment use the spacing scale (`xs` through `3xl`). `FlexRow`, `FlexCol`, and `FlexStack` are the row, column, and stacked column. Gap defaults to `{spacing.md}` when a stack does not set one.

### 06 Navigation and page chrome

In [Navigation](packages/ui/CATALOG.md#navigation), keep related parts beside the parent and import them from the same package entry. For example, `@shared/ui/sidebar` provides `Sidebar`, `TeamSwitcher`, `NavMain`, `SidebarNavigationList`, `SidebarNavRow` and `NavUser`. These parts share the sidebar’s collapsed state. Each keeps its own Figma master, story and tests.

#### Platform and Studio layouts

Use one [PageShell](packages/ui/src/layout/page-shell/PageShell.tsx) for the document and its providers. [PlatformLayout](packages/ui/src/platform/layout/PlatformLayout.tsx) from `@shared/ui/platform-layout` supplies the main landmark for product content. [StudioLayout](packages/ui/src/studio/layout/StudioLayout.tsx) from `@shared/ui/studio-layout` links to the workspace screen’s own main landmark. Hide the footer in the portfolio editor. Both layouts compose the floating Header and responsive Footer. Supply account, language and permission-dependent controls from the app. Site pages keep their own branding and navigation.

#### Header

[Header](packages/ui/src/layout/header/Header.tsx) from `@shared/ui/header` accepts leading content, navigation, search, settings and actions. Choose the `public`, `studio` or `portfolio` context and a viewport preset. The host owns sticky positioning and menu behavior.

#### Footer

[Footer](packages/ui/src/layout/footer/Footer.tsx) from `@shared/ui/footer` arranges brand, navigation, settings and copyright in desktop rows or mobile stacks. Keep the final row clear of floating actions.

#### Published page chrome

The published page is not a second component library. It is the same type and accent, applied to a dark canvas.

- The published header uses a floating glass bar with a minimum height of 56px. Sticky behavior and the published theme tokens are unchanged.
- The hero title uses the portfolio hero clamp (see Typography). One accent-colored period is the only decorative color in the headline.
- The role line is `clamp(22px, 3vw, 38px)`; the summary is 17px with line height 1.8, max 720px, muted.
- Studio buttons (`md`) are at least 46px tall, 14px semibold, `{rounded.lg}`. `primary` uses the primary fill; `subtle` uses the card fill with a hairline.
- Standard published `.folio-section` blocks stack with a top hairline and 56px vertical padding (38px below 600px). In `PortfolioLayout`, the default h2 uses `clamp(27px, 3vw, 42px)` with a 30px bottom margin and scrolls with the page. Minimal uses 36px vertical padding and a 28px h2. The first Consultant section omits its top border and top padding.

Published navigation links use 13px type. The mobile navigation trigger and language switch use a fixed 10px radius.

### 07 Display and media components

#### FolderStack

[FolderStack](packages/ui/src/collections/folder-stack/FolderStack.tsx) from `@shared/ui/folder-stack`

Layered folder tabs. Selecting a tab brings its layer forward and dims the rest. Hover previews a tab without selecting it. A reset control (with an accessible `resetLabel`) clears the selection and returns the stack to its resting layers. Selection and reset must be reachable by keyboard.

#### Steps

[Steps](packages/ui/src/collections/steps/Steps.tsx) from `@shared/ui/steps`

Use numbers for a sequence or icons for named sections. The current marker takes the primary color and a soft glow. In a sidebar, space the markers across its full height and extend the connectors between them. Allow scrolling when the list needs more room. Below 6rem of available width, stack the marker above the label and hide the connector. In Appearance, selecting a step scrolls to the section and scrolling updates the current step. Keep Reset beside the search field and use the medium corner radius for the field.

#### Timeline

[Timeline](packages/ui/src/collections/timeline/Timeline.tsx) from `@shared/ui/timeline` with `@shared/ui/timeline-item` children

A left connector line with one marker per entry. Markers are small filled dots on the connector. The active or current entry takes the accent marker and stronger text. Items keep 16px padding and vertical rhythm. Connectors use the hairline color, never the accent.

#### Media

`@shared/ui/media`, `@shared/ui/iframe-preview` and `@shared/ui/location-map`

Every external or embedded source defines five states: **preview** (stable aspect ratio, reserved height), **consent** (explain the third-party source and ask before loading), **loading**, **error** (message and safe retry or a link out), and **external source** (label the origin). Never stretch or crop screenshots until the UI becomes misleading. Map frames use the 400px, 12px-radius frame. Do not show blurred private screenshots in public cards.

#### Data display

`@shared/ui/data-table`, `@shared/ui/collection-grid` and `@shared/ui/list`

Tables use semantic tokens with a hairline header, tabular numerals, and a sticky header when scrolling. Filters sit above the data and show active filters as removable tags. Lists reuse Card or Item rows. Every collection defines its **empty state**: an explanation, a clear action if allowed, and no fabricated records.

### 08 Chat and companion components

`packages/ui/src/chat`

Compose [ChatWindow](packages/ui/src/chat/chat-window/ChatWindow.tsx) with `@shared/ui/chat-input` and `@shared/ui/chat-starters`. Keep requests, permissions and persistence with the host. Existing Studio and visitor screens still use legacy chat contracts.

#### Chat contracts

- **Composer** shows three draft lines in inline and stacked layouts, with scrolling for longer messages. Enter sends, Shift+Enter adds a line and Stop returns focus to the draft. A starter fills the draft without submitting.
- **Feature guide and starters** use the shared effect compositions on individual cards. The guide uses a labelled bell-off button to turn off automatic tips.
- **Messages** use `@shared/ui/chat-bubble` or `@shared/ui/chat-message-bubble`. All bubbles use the active brand tint, with a stronger fill and border for sent messages. Set `arriving` only for new items. Keep keys stable during streaming. History stays still.
- **Conversation details** use a small monospace note with a transparent background. An optional info button reveals the detail and closes it with Escape.
- **Conversation layout** keeps 6px between the thread and composer. Scrollable threads use a short edge fade where there are more messages to reveal.
- **Motion** uses a 200ms fade and 6px rise for new messages and notices. Respect reduced motion for entrances and the dots in `@shared/ui/chat-typing`.
- **Companion** uses `@shared/ui/agent-companion` and `@shared/ui/agent-notice`. The floating Studio launcher starts at [60 px](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=4390-5924) on the homepage and in Studio. The dock and Theme settings share a 16 px zoom step and a 48–208 px range. Preserve saved sizes and positions. The notice carries `shadow-md`. Keep the wrapper transparent.
- **Neutral assistant** uses `agent="neutral"` on the avatar, companion or guided companion to omit the product badge and accessories. Supply the host’s translated name. Studio remains the default avatar.

### 09 Sections and page compositions

#### Section library

Find the [section primitives](packages/ui/CATALOG.md#sections) in `packages/ui/src/sections`. Use `Card` for service items and `RadioButton` for labelled choices in `RadioGroup`. Pass the form name and selected value to the group. Existing `SectionCard` wrappers and custom `RadioGroupItem` labels remain supported.

Use `@shared/ui/section` for new compositions. The frame owns width and spacing and accepts background, header, cover, content and footer. PageForge portfolio sections use the following `.library-section` contract ([stylesheet](packages/pageforge/src/editor/portfolio/sections/section-presentation.css)). The published portfolio page chrome is described under Published page chrome.

**Portfolio `.library-section`.** The base stylesheet applies a top `--border` hairline and `3.5rem` (56px) vertical padding. An unvarianted direct h2 uses `clamp(27px, 3vw, 42px)`, line height 1.15 and a `1.5rem` bottom margin. Body copy is muted with line height 1.8. Links use `--foreground`. Use `data-alignment` for centered or right alignment. The content grid defaults to 3 columns and accepts 1, 2 or 4 with `data-columns`. At 700px and narrower, the gallery and section-view grids collapse to one column.

**Services** — The standard Cards layout places the introduction beside stacked cards from a 64rem section width, uses a two-card row from 32rem, and stacks the introduction and cards below 32rem. Gallery and compact use the same cards. Numbered editorial uses a ruled list with inline number, title and description from 48rem, and stacks the three elements at narrower widths. Breakpoints follow the section container in both the portfolio and its preview.

**`section-prose`** — Each article has 20px vertical padding and a bottom hairline.

**`section-item-value`** — 32px, weight 650. Period labels are 13.6px. Statistic headings (`.section-view-statistics h3`) are 48px in `{colors.accent}`.

**`section-timeline`** — A left hairline. Each item has 16px padding and 16px vertical margin. Step lists use the same item padding.

**`section-masonry`** — Column gap `{spacing.md}`. Each article is a hairline card with 16px radius and 20px padding.

**`section-type-cta`** — Centered. The action is an inline accent outline, 8px radius, padding 12px 20px.

**`section-contact-form`** — Max width 680px, 12px gap. Inputs, the textarea, and the button use the studio surface, a hairline, 8px radius, and 12px padding. Text inherits the page font.

**`section-location`** — The map frame is full width, 400px tall, 12px radius, with no border.

**People and clients** — Team and profile photos are 180px squares, cropped to a circle. Client logos are 120px tall and contained, not cropped.

**Quotes and code** — Blockquotes are italic, with a 3px `{colors.accent}` rule and 20px of inline start padding. `pre` blocks use the studio surface, 12px radius, and 16px padding.

**Video** — Native video is full width, at most 600px tall, with 12px radius.

#### Functional sections

Fitness and Jobs entries are future UI targets.

Sections that carry data or tools share the library-section frame and add behavior without a new palette. Each defines loading, empty, error and permission-denied states.

| Section | Contract |
| --- | --- |
| Tasks | Chronological rows with a clear completion control; time order matters more than decoration |
| Calendars | Day, week and agenda views; drag indicators are predictable; status never relies on color alone |
| Boards | Columns of cards, horizontal scroll with a visible affordance on mobile |
| Fitness | Touch-first completion, meal and gym flows, reminders; tabular numerals for reps and hours |
| Jobs | Dense results with source, entitlement and irreversible-action labels |
| Assistant | Honest loading and source labels; never imply AI success before it is confirmed |

#### Experience hierarchy and page compositions

| Surface | Composition | Primary action and visual restraint |
| --- | --- | --- |
| MyDevStudio marketing home | V12 order: shared header → Aurora hero with Create page → five miniature website examples → assistant composer → feature cards → live theme preview (Portfolio/CV) → section explorer → FAQ → closing CTA and footer. See the [product direction skill](.agents/skills/mydevstudio-product-direction/references/visual-direction.md) | One primary CTA per region; do not claim unavailable AI or billing capabilities |
| Published `/{username}` portfolio and CV | Sticky floating header (min 56px) → hero/introduction → configured section blocks in user-defined order → contact/links/footer | Honor publication visibility and the selected portfolio theme, never expose owner-only controls or private data |
| Studio owner/editor | Navigation/workspace context → page title/status → action toolbar → editor/preview in balanced panels → inline success/error feedback | Save/publish clearly distinct; preserve unsaved state, revision conflict and owner access controls |
| Studio assistants, Job Hunter and billing | Compact workspace navigation → task/conversation/results area → persistent contextual controls; tables where data dense | Label loading, source, entitlement and irreversible actions; do not imply AI success until confirmed |
| Fitness OS | Responsive day/week calendar or agenda → chronological task rows → drill-down details, meal/gym task flows and reminders | Touch-first completion/drag affordances; time order matters more than decorative categories; preserve task ownership and skip logic |
| Storybook | Isolated components with theme/brand/spacing controls and meaningful state fixtures | Story states demonstrate controls, not personal credentials or production records |

**Illustrative Studio screen:**

```text
DESKTOP 1280px content maximum
┌─────────────────────────────────────────────────────────────┐
│ Navigation  │ Workspace title      Status      Preview Save │
├─────────────┼──────────────────────────────┬───────────────┤
│ Sections    │ Selected section editor      │ Live preview  │
│ Theme       │ Labels, validation, controls │               │
│ Settings    │                              │               │
└─────────────┴──────────────────────────────┴───────────────┘
MOBILE: app bar → section picker → editor → preview toggle;
actions remain reachable above the safe-area inset
```

**Illustrative Fitness screen:**

```text
MOBILE 375px
┌──────────────────────────┐
│ Today · date picker      │
│ Day / Week / Calendar    │
│ 08:00 Breakfast      ○   │
│ 11:30 Water          ✓   │
│ 13:00 Lunch          ○   │
│ 18:00 Gym            ○   │
│ Add task                 │
└──────────────────────────┘
Desktop: calendar/agenda alongside task detail; retain chronological order
```

These are **targets for future UI changes**, not claims that every illustrated screen exists today.

### 10 Website and app templates

#### Website templates

Templates are editorial compositions assembled from reusable sections. Each template has its own **independent brand identity** (palette, type pairing, imagery), expressed through `data-portfolio-theme` and section settings, not by forking shared components. A template never copies a shared control: it composes `packages/ui` components and sections, and it adds only a layout and art direction. Template starters live in `packages/pageforge/src/templates/block-templates.ts`.

The [Editorial Portfolio starter](packages/pageforge/src/portfolio/starters.ts) uses PageForge's cover, split and flow layouts. The Split layout keeps the aside in view while the main content scrolls when the page container is at least 48rem wide. Below that width, the aside follows the main content in reading order.

#### App templates

The Fitness OS composition is a future UI target.

| Surface        | Composition                                                           |
| -------------- | --------------------------------------------------------------------- |
| Studio editor  | Navigation, workspace title, status, toolbar, editor and live preview |
| Fitness OS     | Agenda or calendar, task rows, detail drill-down                      |
| Marketing home | The V12 order in the experience hierarchy above                       |

## Do's and Don'ts

- Reach for `packages/ui` components before adding a one-off control.
- Reuse icons from [the shared icons folder](packages/ui/src/icons) via `@shared/ui/icons`, or import standard glyphs directly from `lucide-react`. Use the shared exports for brand icons.
- Keep one accent on a page. Cyan is the product accent. Red is for contrast marks and destructive actions.
- Use the spacing and radius tokens for new controls. Published Studio buttons follow the portfolio radius via `rounded-lg`. The published navigation and language triggers keep their fixed 10px radius.
- Apply the documented shadow to the outer surface. Dialogs use `shadow-lg`. Floating navigation and the lightbox can use `shadow-xl`.
- Set the interface theme with `data-theme`, the resolved mode with `data-mode` and the optional brand with `data-brand`. Do not hard-code a new hex for a one-off screen.

### 11 Responsive, accessibility and interaction rules

#### Responsive layout and density

Use existing breakpoints and available CSS variables as the source of truth. For new compositions, target:

| Width | Gutters | Layout |
| --- | --- | --- |
| 320–639px | 16px | One-column content; horizontal tabs scroll with visible affordance; drawers for long navigation |
| 640–1023px | 24px | Flexible two-column cards where readable; editors switch between stacked/toggleable preview |
| 1024–1279px | 32px | Side navigation + workspace, bounded content |
| >=1280px | 40px | Limit reading/content width to ~1200–1280px; avoid infinitely stretched text |

Maintain the existing **4px base scale and Compact / Comfortable / Spacious presets**; do not replace them with an incompatible 8px-only spacing model. Composition gaps should generally use multiples of 8px, with 4px for small icon/label alignment. Desktop marketing sections may use the existing 56px published-section rhythm. Prefer 44px usable touch targets for primary mobile interactions; the 24–36px compact controls documented above remain appropriate in dense desktop toolbars when their tap targets are enlarged on touch layouts. Use tabular numerals for hours, workout reps, prices and analytics.

Image handling: avatar 1:1, portfolio/feature preview 16:9 or contained original ratio, card preview 4:3 or 16:9 consistently within its grid; never stretch or crop screenshots to the point that their UI becomes misleading. Reserve media height before loading. Do not show blurred private screenshots in public gallery cards.

#### Motion and interaction language

The established quiet 150ms hover transition and 200ms dialog animation remain the default. **Framer Motion is already a workspace dependency**, but is optional per screen. Use motion sparingly:

- Card hover: static cards have no interaction-driven lift. `interaction="lift"` uses the active motion recipe for movement, strengthens the border on fine-pointer hover and uses `shadow-lg`. Keep nested buttons independently reachable and avoid combined hover effects that obscure labels.
- Section entrance: opacity + 8–12px translation over 220–320ms, once when relevant; no page-wide cascade of dozens of animated controls.
- Dialogs/drawers: focus trapped and restored; no animation that delays interaction. Keyboard Escape closes dismissible overlays.
- Theme switching: no flash of incorrect appearance across route changes; changing palette must not silently reset density or radius settings.
- Calendar/task interactions: direct and predictable drag/drop indicators; completion status is readable without relying on bounce, confetti or color alone.
- Under `prefers-reduced-motion: reduce`: remove decorative transforms, parallax, scroll reveals and autoplay; preserve clear instantaneous state changes. On touch devices, never hide a mandatory action behind hover.

Use the existing component and palette semantics from the sections above, not new one-off CSS colors. WCAG AA contrast targets: 4.5:1 for normal text, 3:1 for large text and relevant non-text UI boundaries. Keyboard focus must be visible on both dark studio and light component canvas, ideally using the established outline/ring tokens. Preserve zoom usability at 200%, including dialogs and mobile navigation.

#### Theme and state matrix

Test these as _independent_ dimensions: interface theme (Platform/Studio), mode (light/dark/system), brand palette (`data-brand`), density, radius/text scales, and published portfolio RGB theme (`data-portfolio-theme`). Do not overwrite publication-specific palettes via the editor's component theme. Read [Tailwind and theme reference](docs/reference/tailwind.md) and [shared token entry](packages/theme/src/tokens/index.css) before editing the token pipeline.

Every major block must define:

| State | Expected treatment |
| --- | --- |
| Loading | Skeleton matches final text/media geometry and reserves space |
| Empty | Useful explanation, clear action if allowed, no fabricated sample records |
| Error | Error message + safe retry while preserving user edits |
| Permission denied | Explicit sign-in/access state, without private data fallback |
| Saving/processing | Non-duplicating action, disabled only as needed, status announced |
| Success | Confirmed result and clear next action, not an optimistic promise |
| Offline/notification unavailable | Honest fallback and recovery instructions |

For authentication, billing, AI and saved tasks, **visual polish must not change behavior**: keep the server as authority for access, published snapshots, subscriptions, revisions, and ownership. Do not make disabled integrations look available.

#### Component ownership and reuse

1. Search the [UI catalog](packages/ui/CATALOG.md) and check [public exports](packages/ui/package.json). Prefer `@shared/ui/button`, `@shared/ui/card`, `@shared/ui/header`, `@shared/ui/carousel`, `@shared/ui/empty-state`, `@shared/ui/skeleton`, `@shared/ui/dialog` and `@shared/ui/theme-scope`.
2. Build shared primitives under the owning family in `packages/ui/src`. Put token definitions in `packages/theme/src/tokens`. Keep global styles shared.
3. Put MyDevStudio-only screen composition in `apps/my-dev-studio/src/features/<domain>`, shared sections and published compositions in `packages/ui/src/sections`. Follow [conventions](docs/conventions.md) and each app's AGENTS.md.
4. Storybook must cover default, hover/focus, disabled, loading, error and dark states for new shared controls. Keep examples fictional, accessible and independent of live provider credentials.
5. For reusable compositional inspiration, use [Once UI blocks](https://docs.once-ui.com/basics/structure) conceptually, adapting to the current shared UI system rather than introducing a competing component library.

### 12 Figma governance and visual acceptance

#### Figma design governance

1. Approved Figma masters define visual appearance. React defines shipped behavior.
2. Reuse shared components and keep their master IDs and editable properties. Never detach a shared component to restyle it.
3. Mark every design as **approved** or **proposal**. Only approved designs drive implementation.
4. Verify desktop, tablet and mobile layouts in Light, Dark and one alternate theme.
5. Never duplicate shared UI components inside section or template libraries. Import the shared master.
6. Track visual approval, React parity and Code Connect publication as three independent states.

Where an approved Figma design and the React source differ, reconcile them: record the engineering change in the plan rather than overwriting either side. Use [`docs/designs/README.md`](docs/designs/README.md) as the design navigation index. Active plans are not duplicated here.

#### Visual acceptance checklist

For changes to prominent screens, capture and review **375×812 mobile, 768×1024 tablet and 1440×900 desktop**. Include light/dark foundation states; for published portfolios, test light/dark user-selected portfolio themes; include one alternate brand, text scaling and Compact/Spacious density. Check 320px widths and 200% text zoom.

- No horizontal page overflow, clipped headings or scroll-locked dialogs.
- Header, primary CTA, information hierarchy and forms readable without hover.
- Screenshot/preview media displays at stable aspect ratios without layout shift.
- Contrast, keyboard order, focus, screen-reader labels and reduced motion are verified.
- Calendar chronological ordering and task controls remain usable on touch.
- Loading, empty, failure, disabled and permission states have coherent visual output.
- Authentication, private-profile visibility, persisted preferences, billing and state revisions remain unchanged by visual-only work.
- Run and report relevant `pnpm check:docs`, `pnpm check:links`, `pnpm check`, `pnpm test`, Storybook build, targeted app builds, and Playwright/visual tests from an actual checkout. A GitHub file change alone does **not** verify these checks.
