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
  destructive: "#ff5f53"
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
    fontFamily: "Geist Mono, var(--font-geist-mono), ui-monospace, monospace"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.6
    letterSpacing: 0.15em
  code:
    fontFamily: "var(--font-mono), ui-monospace, monospace"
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
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    size: 40px
  badge:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    padding: 2px 8px
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: 24px 0
  input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    height: 36px
    padding: 4px 12px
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
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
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
    rounded: 9px
    height: 46px
    padding: 12px 20px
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

Published portfolios read as a dark studio: navy canvas, one cyan accent, Geist for reading, and a mono eyebrow for labels. The shared UI kit in `packages/ui` is the editing surface. It is closer to a compact product UI: white canvas, near-black primary, gray secondary, and small 8px corners.

The YAML describes the White/Light reference UI at comfortable density and base radius. Studio and portfolio entries describe named surfaces. Resolve other brands, modes and preferences through the shared theme. Update this document alongside changes to canonical values. The [foundation register](docs/designs/ui-v2-foundations.md) records Figma bindings, compatibility differences and outstanding decisions.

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

## Colors

### 03 Theme and token foundations

#### Theming pipeline

Users repaint the product through the Appearance dialog (`AppearanceOptions`). Their choices persist in `useThemeStore` (`@shared/runtime/user`), are validated against `themeOptions` (`@shared/config/theme`) and are written to `<html>` as `data-*` attributes before paint:

| Attribute | Values | Resolved by |
| --- | --- | --- |
| `data-theme` | light, dark (system resolves to one) | every token layer |
| `data-accent` (platform) / `data-brand` (foundation hosts) | Use the brand list in `@shared/config/theme`; full brand modes and accent-only selections have different semantics | `foundation/platform-rgb.css` / `tokens/palettes.css` |
| `data-portfolio-theme` + `--portfolio-*` vars | 8 themes: studio, paper, graphite, bloom, gloom, ink, dune, harbor | `packages/types/src/portfolio/themes.ts`, `platform-rgb.css`, `portfolio/presets.css` |
| `data-spacing`, `data-radius`, `data-border`, `data-shadow`, `data-font`, `data-weight`, `data-tracking`, `data-scale`, motion | presets in `themeOptions` | `tokens/appearance.css` |
| `data-transition`, `data-animation`, `data-ease`, `data-perspective` | motion presets in `themeOptions` | `tokens/appearance.css` |
| `data-effect-intensity` | none, subtle, balanced (default), expressive; set on any scope | `tokens/effects.css` |

The serif choice (`data-font="serif"`) is Georgia: `--font-serif: Georgia, "Times New Roman", serif` in `tokens/primitives.css`. Figma's `font-family` Serif mode shows Source Serif 4 as a stand-in because Georgia is not installed in Figma.

On platform pages (`data-platform="mydevstudio"`), `portfolio/bundle.css` maps the RGB channels to the semantic tokens (`--background`, `--card`, `--primary` …); `tokens/tailwind.css` exposes those as Tailwind utilities. Components that read only semantic tokens therefore follow every choice automatically. A component that hardcodes a color breaks all of them.

Tailwind generates utilities only for folders listed with `@source` in `styles/foundation.css`. When code moves to a new folder (for example `apps/my-dev-studio/views`), add the folder there or its classes silently disappear. The agent-facing guide is the [theming reference](.agents/skills/mydevstudio-product-direction/references/theming.md).

#### Reference palette

The component theme defaults to a light gray scale. Brand color is a swap, not a second system. The product default brand is cyan. Red is the accent used for a single contrast mark, such as the hero period. Destructive and validation text uses the red-600 step, not the brand accent. Known gap: `#ff5f53` on white is about 3:1, below the 4.5:1 minimum for normal text.

| Token                     | Value     | Use                                           |
| ------------------------- | --------- | --------------------------------------------- |
| `{colors.canvas}`         | `#ffffff` | Page and dialog background                    |
| `{colors.ink}`            | `#0a0a0a` | Primary text and primary buttons              |
| `{colors.surface}`        | `#f9f9f9` | Cards                                         |
| `{colors.muted}`          | `#595959` | Secondary text                                |
| `{colors.primary}`        | `#0a0a0a` | Default button, badge, selection              |
| `{colors.on-primary}`     | `#ffffff` | Text on primary                               |
| `{colors.secondary}`      | `#151515` | Secondary button                              |
| `{colors.destructive}`    | `#ff5f53` | Destructive text and soft destructive buttons |
| `{colors.hairline}`       | 14% ink   | Soft borders on cards, fields, and menus      |
| `{colors.ring}`           | `#595959` | Focus ring                                    |
| `{colors.accent}`         | `#67d8e7` | Published-page accent on the dark canvas      |
| `{colors.accent-light}`   | `#0d6e84` | Same accent when the published page is light  |
| `{colors.canvas-studio}`  | `#090f1a` | Published page background                     |
| `{colors.surface-studio}` | `#101929` | Published cards and header surface            |
| `{colors.ink-studio}`     | `#eaf1f9` | Published body text                           |

Sixteen brand ramps exist (sand, gray, slate, red, orange, yellow, moss, green, emerald, aqua, cyan, blue, indigo, violet, magenta, pink). Each ramp runs from step 100 (darkest) to 1200 (lightest), with 15%, 30%, and 50% mixes of step 600. Switching `data-brand` retints `--primary` and related surfaces. It does not change radii, type, or spacing.

Dark mode inverts the component theme: background becomes `#0a0a0a` and primary becomes `#ffffff`. The published page has its own light theme through `data-theme="light"` on the studio RGB tokens.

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

These come from the Figma Palette Pilot reconciliation. The source is `packages/theme/src/tokens/palettes.css`.

| Palette       | Roles                            | Value                          |
| ------------- | -------------------------------- | ------------------------------ |
| Emerald Light | primary, focus ring / muted text | step 400 `#0c6551` / `#0b765c` |
| Violet Light  | primary, focus ring, muted text  | step 400 `#7d04e4`             |
| Slate Light   | primary, focus ring, muted text  | step 400 `#52586f`             |
| White Light   | muted text, focus ring           | gray 400 `#595959`             |
| White Dark    | accent foreground                | gray 200 `#151515`             |

The 12 light palettes without a Figma mode (Aqua, Blue, Cyan, Gray, Green, Indigo, Magenta, Moss, Orange, Pink, Red, Yellow) use step 400 for primary, focus ring and muted text. Studio Light uses cyan 400 for muted text and focus ring. These values are in code only. `--info` fills take `--info-foreground`, which is black.

Filled danger buttons read `--button-danger-fill` and `--button-danger-text`, not `--destructive`. White, Violet, Emerald, Sand and Slate Light fill with the deep red `#a82438` under white text, because white on red-600 is below 4.5:1.

Gradients have two shared recipes in `tokens/appearance.css`, set with `data-gradient` and matched by the Figma paint styles of the same name: **Subtle** runs 180° from primary to secondary, and **Vivid** runs 120° through accent, primary and secondary. Appearance thumbnails preview these recipes.

Figma covers the Copper, Platform, Violet, Emerald, Sand, Slate, Graphite, White and Aurora palettes. The other 14 exist only in source and are not approved designs. See the [foundation register](docs/designs/ui-v2-foundations.md) for their contrast gaps.

#### Platform backdrop

MyDevStudio platform pages start with the Platform palette in dark mode. Saved viewer preferences take precedence. Published websites and app pages keep their existing appearance defaults.

Platform controls use a distinct focus ring and popover surface in Dark. Input borders use the Platform palette with more contrast than the decorative borders. Success and warning retain their green and orange fills across brands. Use the paired foreground on filled controls and the status text tokens on plain or tinted surfaces.

Use `gradient="platform"` on `Background` for the radial glow and add `effect="milky-way"` when a surface needs the static dot field and orbit artwork. See the [Background component
guide](packages/ui/src/layout/background/README.md).

## Typography

### 04 Typography, spacing, shapes and elevation

Component and body type is Geist, loaded by the app root layout as `--font-geist-sans`. Geist Mono (`--font-geist-mono`) is used for eyebrows and the scroll hint. Inter is not loaded.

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

The type scale is multiplied by `--text-scale` (default 1): 12, 14, 15, 16, 18, 19, 20, 24, and 30px. Section body copy uses `text-body` (`--text-body`, 15px); item titles use `text-item` (`--text-item`, 19px). Both follow the existing Small/Base/Large scale.

`SectionHeading` separates semantic `level` (1/2/3) from visual `variant`. The default `standard` uses `text-section`, capped at 42px (`clamp(27px, 3vw, 42px)`). Approved editorial display headings are opt-in: `display-sm` caps at 52px, `display` at 60px, and `display-lg` at 64px. These viewport clamps do not multiply by the body text scale. Preserve intermediate approved Figma display sizes as art direction; they are not standard section headings or a claim that every composition ships in React. Published hero titles retain their own `clamp(52px, 7vw, 96px)`, weight 650, and tracking `-0.07em`.

In `@shared/ui-v2`, `layout="responsive"` picks the Figma mobile, desktop or wide size from the width of the heading's own column. The `theme-accent` second line, and the PageHeading `cinematic` and `standard-accent` accent lines, fade from the text colour into the theme colour; `landing` uses a solid mix of the two.

The shared Figma masters are [SectionHeading](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=117-332) and [StudioButton](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=118-1103). StudioButton labels use Geist with linked `Code/Button/Medium` or `Code/Button/SemiBold` styles and `font/sans` + `text/sm` bindings. Portfolio display font overrides remain separate.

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

Saved Relaxed, Cozy, Wide, and Extra preferences resolve to Spacious.

Fixed 40px spacing uses Tailwind's existing ten-unit step (`spacing/10` in Figma, `--spacing-10 = 10 × --spacing` in code). It remains 40px across density modes. Use `spacing/xl` for density-aware 24/32/40px spacing; do not bind a fixed Comfortable 40px padding to its 32px default. Invariant pill rounding uses the existing `--radius-full: 9999px`, mapped to `radius/full` in every Figma radius mode.

Published sections use a wider rhythm: 40px page padding, 82px section padding, and a 64px gap between the sticky heading column and the content. The content column starts at 1200px max width. The floating site header is at least 56px tall inside the 1280px content width (see Navigation and page chrome).

### 02 Stylesheet architecture and mandatory styling policy

Keep canonical tokens and generic foundations in `packages/theme/src`. UI v1 owns composition, source discovery, compatibility names and component recipes. Global bundles load tokens, themes, layout rules and resets. The Storybook demo shell lives with the Storybook app.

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

Two stacks share one component library. **Foundation** is the token + Tailwind layer (`data-brand`, `data-theme`, appearance). **Portfolio** is the RGB palette model for published pages (`data-portfolio-theme`, section frames, site chrome). Storybook and token-only hosts load foundation only so toolbar brands are not overridden by portfolio remaps.

#### Entry points

| Import | Loads |
| --- | --- |
| `@shared/ui-v2/foundation.css` | Shared tokens, Tailwind utilities and RGB adapters for standalone v2 hosts. A host that already loads v1 foundation can use both component packages with that single import. |
| `@shared/ui/foundation.css` | Tailwind, design tokens, shared surfaces. **Storybook.** |
| `@shared/ui/app.css` | Foundation, document defaults and portfolio bundle. **MyDevStudio root layout.** |
| `@shared/ui/globals.css` | Same file as `app.css`. |

Lazy or partial loads: `@shared/ui/portfolio/bundle.css` (portfolio CSS without the foundation `@source` setup), `@shared/ui/examples.css` (example carousel pages).

#### Repository layout

```tree
packages/ui/src/styles/
  app.css                 Full app (foundation + portfolio bundle)
  foundation.css          Tailwind + tokens + shared surfaces
  tokens/index.css        Compatibility entry for @shared/ui/shadcn.css
  foundation/             UI v1 adapters, product aliases and motion
packages/theme/src/
  tokens/                 Primitives, generated palettes, preferences and utilities
  foundation/             Browser, document, sidebar and RGB rules
  foundation.css          Shared entry point for both UI versions
```

Component styles sit beside their components. Portfolio layout, presets, and the RGB-to-semantic mapping live in `packages/ui/src/styles/portfolio/`. Chat styles live in `packages/ui/src/chat`; section sheets live in `packages/ui/src/sections`. Public names such as `@shared/ui/components.css`, `@shared/ui/sections.css`, and `@shared/ui/surfaces.css` still resolve to those files.

#### Where to edit

| Change                  | File                                         |
| ----------------------- | -------------------------------------------- |
| New brand or mode token | `packages/theme/src/tokens/`                 |
| Shadcn semantic token   | `packages/theme/src/tokens/palettes.css`     |
| Document defaults       | `packages/theme/src/foundation/document.css` |
| Section layout          | `sections/section/section-presentation.css`  |
| Portfolio theme preset  | `styles/portfolio/presets.css`               |
| Site header or nav      | `navigation/header/`                         |

Platform and portfolio colors share the same semantic roles. Edit Platform-specific primitives in `tokens/platform.css`. The published portfolio accent pairs and default surfaces come from `@shared/types/portfolio/themes`; `pnpm --filter @shared/ui generate:portfolio-tokens` projects them into CSS.

Implementation detail for contributors: [packages/ui/src/styles/STYLES.md](packages/ui/src/styles/STYLES.md) mirrors this section and links back here.

## Elevation & Depth

Controls sit on the page as flat surfaces. A card or dialog is separated by its border, not by a drop shadow. Solid buttons and the selected segmented option use a 1px top inset highlight.

The static inline theme in `tokens/tailwind.css` emits the `shadow-*` utilities and public `--shadow-*` variables from the same recipes. Opacity scales with `--shadow-level`, set by `data-shadow`: `none` 0, `soft` 1 (default), `medium` 2, `strong` 3. Figma effect styles `shadow/xs…2xl` show level 1. Choose by role: cards `sm` or none, hover and popovers `md`, lead panels `lg` at most, `xl`/`2xl` only for dialogs, the floating chat and tooltips.

| Token | Value at level 1                |
| ----- | ------------------------------- |
| `xs`  | `0 0.5px 1px rgb(0 0 0 / 0.05)` |
| `sm`  | `0 1px 2px rgb(0 0 0 / 0.05)`   |
| `md`  | `0 2px 4px rgb(0 0 0 / 0.08)`   |
| `lg`  | `0 5px 10px rgb(0 0 0 / 0.12)`  |
| `xl`  | `0 8px 16px rgb(0 0 0 / 0.16)`  |
| `2xl` | `0 16px 32px rgb(0 0 0 / 0.2)`  |

Fields have no inner shadow. In light mode they are `{colors.canvas}` with a border mixed toward `{colors.ink}`. In dark mode the fill is a 6% foreground wash. Dialogs and menus are flat panels with `{rounded.xl}` and a hairline. Published cards keep `0 6px 26px rgb(0 0 0 / 0.05)`. The site header is a floating glass bar: 65% card fill, `backdrop-blur-2xl`, a hairline, and a soft diffuse shadow. It is the one deliberate exception to the flat-surface rule.

Focus is a 2px ring at 40% `{colors.ring}` on components. A focused field also darkens its border to `{colors.ink}`. The published page keeps a 2px `{colors.accent}` outline with 4px offset. Disabled solid controls switch to the muted fill and muted text. They do not fade to 50% opacity. Published pages still fade disabled controls to 48%.

Motion is short. Cards wash their background on hover over 160ms and stay in place. Dialogs fade and scale from 95% over 200ms. The easing curve is `cubic-bezier(0.4, 0, 0.2, 1)`.

### Effects and motion variables

`packages/theme/src/tokens/effects.css` holds the Figma "Effects & Motion" variables (Proposals / Effect intensity and Motion accessibility). They are plain CSS variables, not components: compose them in a class or `style`. `data-effect-intensity` picks the level on any element; `:root` is Balanced. Every value reads the semantic colors, so effects follow the theme. The story **UI V2/Effects/Effects & Motion** shows each one with its live values.

| Variable | None | Subtle | Balanced | Expressive |
| --- | --- | --- | --- | --- |
| `--effect-glow-color` | `var(--primary)` | same | same | same |
| `--effect-glow-opacity` / `-blur` / `-spread` | 0% / 0 / 0 | 15% / 8px / 0 | 40% / 20px / 0 | 75% / 38px / 2px |
| `--effect-ambient-shadow-opacity` / `-blur` / `-y` / `-spread` | 0% / 0 / 0 / 0 | 8% / 18px / 6px / -3px | 13% / 45px / 20px / -8px | 20% / 60px / 28px / -12px |
| `--effect-glass-color` / `--effect-glass-border-color` | `var(--card)` / `var(--border)` | same | same | same |
| `--effect-glass-opacity` / `--effect-frosted-opacity` / `--effect-translucent-opacity` | 0% / 0% / 0% | 20% / 45% / 25% | 30% / 68% / 40% | 45% / 82% / 55% |
| `--effect-glass-blur` / `--effect-frosted-blur` | 0 / 0 | 4px / 12px | 12px / 16px | 24px / 40px |
| `--effect-glass-border-opacity` | 0% | 20% | 40% | 60% |
| `--effect-gradient-start` / `-end` / `-angle` | `var(--primary)` / `var(--accent)` / 135deg | same | same | same |
| `--effect-gradient-opacity` | 0% | 55% | 100% | 100% |
| `--effect-border-width` / `--effect-beam-width` | 0 / 0 | 1px / 2px | 2px / 3px | 3px / 3px |
| `--effect-beam-intensity` / `--effect-shine-opacity` | 0% / 0% | 55% / 55% | 100% / 100% | 100% / 100% |
| `--effect-pattern-size` / `-gap` / `-opacity` | 24px / 22px / 0% | 16px / 32px / 15% | 24px / 22px / 32% | 32px / 16px / 50% |
| `--effect-mask-size` / `-position` / `-feather` | 100% / 50% / 0% | 85% / 50% / 20% | 65% / 50% / 35% | 55% / 50% / 55% |
| `--effect-motion-duration` | 0ms | `--transition-fast` | `--transition-medium` | `--transition-slow` |
| `--effect-motion-easing` | linear | `--ease-in-out` | `--ease-in-out` | `cubic-bezier(0.34, 1.56, 0.64, 1)` |
| `--effect-motion-delay` / `-stagger` | 0 / 0 | 0 / 40ms | 60ms / 80ms | 100ms / 120ms |
| `--effect-motion-translate` / `-scale` | 0 / 1 | 2px / 1.01 | 6px / 1.03 | 12px / 1.06 |
| `--effect-motion-rotate` / `-tilt` | 0 / 0 | 1deg / 3deg | 3deg / 8deg | 6deg / 12deg |
| `--effect-motion-perspective` | `var(--perspective, 800px)` | same | same | same |
| `--effect-parallax-speed` / `--effect-reveal-distance` | 0 / 0 | 0.12 / 12px | 0.25 / 24px | 0.4 / 40px |
| `--effect-spring-stiffness` / `-damping` / `-mass` | 180 / 22 / 1 | 220 / 28 / 1 | 180 / 22 / 1 | 140 / 14 / 1 |

Motion accessibility switches are numbers you multiply by. They sit on `:root` and are not tied to the intensity:

| Variable | Default | Reduced motion, `data-transition="none"` or `data-animation="none"` | Touch (`hover: none` or coarse pointer) |
| --- | --- | --- | --- |
| `--effect-allow-motion` | 1 | 0 | 1 |
| `--effect-allow-parallax` | 1 | 0 | 1 |
| `--effect-allow-pointer-effects` | 1 | 0 | 0 |
| `--effect-allow-continuous` | 0 | 0 | 0 |
| `--effect-duration-multiplier` | 1 | 0 | 1 |
| `--effect-distance-multiplier` | 1 | 0 | 1 |

Use them as `calc(var(--effect-motion-duration) * var(--effect-duration-multiplier))` and `calc(var(--effect-reveal-distance) * var(--effect-distance-multiplier))`. Continuous loops stay off by default; turn them on only with a pause control. Keep shadows at `shadow-lg` or below even at Expressive.

#### Motion base variables

`tokens/primitives.css` sets `--transition-fast` 150ms, `--transition-base` 200ms, `--transition-medium` 300ms, `--transition-smooth` 400ms, `--transition-slow` 500ms and `--ease-in-out` `cubic-bezier(0.4, 0, 0.2, 1)`. `tokens/appearance.css` changes them per user choice:

| Attribute | Values | Sets |
| --- | --- | --- |
| `data-transition` | none, base, smooth, bouncy, micro, macro | `--transition-duration`, `--transition-ease`; micro and macro also rescale `--transition-fast/-medium/-slow` |
| `data-animation` | none, smooth, bouncy | `--anim-speed`, `--anim-ease` |
| `data-ease` | standard, emphasized | `--ease-in-out` |
| `data-perspective` | flat (300px), normal, dramatic | `--perspective` |

## Shapes

Figma `radius/lg` and `radius/xl` map to `var(--radius-lg)` and `var(--radius-xl)`. In Base mode they are 8px and 12px, the same as `rounded-lg` and `rounded-xl`, and `data-radius` scales both. Published portfolios set them to the owner's portfolio radius. The following utility scale is multiplied by `--radius-scale` (default 1). Controls stay small. Cards are the roundest component surface.

| Token            | Value  | Use                          |
| ---------------- | ------ | ---------------------------- |
| `{rounded.xs}`   | 2px    | Close control                |
| `{rounded.sm}`   | 4px    | Tight chrome                 |
| `{rounded.md}`   | 6px    | Inputs, badges, icon buttons |
| `{rounded.lg}`   | 8px    | Buttons, dialogs             |
| `{rounded.xl}`   | 12px   | Cards                        |
| `{rounded.2xl}`  | 16px   | Large shells                 |
| `{rounded.pill}` | 9999px | Theme toggle, status dot     |

Published section cards use 14px. Studio buttons use 9px. Those are fixed radii, not the scale above.

## Components

### 05 Shared UI component contracts

The recipes below are the pieces that define the look, in the same sense as Airbnb's search bar, listing card, and primary button. Controls, sections, editors, and chat surfaces from `packages/ui` are listed in [the UI catalog](packages/ui/CATALOG.md). Visual rules stay here. The catalog is the inventory. Package catalogs are generated with `pnpm generate:catalogs`; edit `catalog.template.md` for written guidance and run `pnpm check:catalogs` to verify the outputs.

#### Button

`packages/ui/src/actions/button`

**`button-primary`** — Background `{colors.primary}`, text `{colors.on-primary}`, a 1px top inset highlight, `{typography.button}`, radius `{rounded.lg}`, height 32px, horizontal padding 10px. Hover mixes the background to 90% opacity. This is the default action.

**`button-secondary`** — Transparent fill, `{colors.ink}` text, and a hairline border. Hover washes 5% foreground over the fill. It keeps the inset highlight.

**`button-outline`** — Transparent fill and a transparent border. Hover draws the hairline. It has no inset.

**`button-ghost`** — Transparent fill and muted text. Hover strengthens the text to `{colors.ink}`.

**`button-destructive`** — White, Violet, Emerald, Sand and Slate Light use `--button-danger-fill` (`{colors.danger-studio-light}`) and white text. Other modes resolve the same component roles through their palette. Hover mixes the fill to 90%.

**`button-link`** — `{colors.ink}` text with an underline on hover.

The `text` variant belongs to `StudioButton` (`packages/ui/src/actions/studio-button`), not `Button`.

Sizes: `xs` 24px, `sm` 28px, default 32px, `lg` 36px. Icon-only sizes match those heights and are square. Icons inside a label are 16px, 14px at `sm`, and 12px at `xs`.

#### Icon button

`packages/ui/src/actions/icon-button`

40px square at the default size, 36px small, 44px large. Radius `{rounded.lg}`. Variants match the button set: solid default, transparent secondary, border-on-hover outline, text-only ghost, and a solid destructive fill. The published theme toggle is the circular exception: 40px, full pill, surface fill, hairline border, accent border on hover.

#### Badge

`packages/ui/src/core/badge.tsx`

`{typography.caption}`, medium weight, full pill, padding 2px 8px. Default is a quiet foreground wash with a hairline. Secondary is a 12% primary wash. Outline is transparent with a hairline. Destructive is a 12% destructive wash with destructive text. The published status dot is separate: 6px, accent fill, and a 4px accent ring at 9% opacity.

#### Card

`@shared/ui/cards` · [implementation](packages/ui/src/cards/card/Card.tsx)

Background `{colors.card}`, text `{colors.ink}`, 1px border, radius `{rounded.xl}`, vertical padding `{spacing.md}`, column layout with a `{spacing.md}` gap. Header and footer pad horizontally by `{spacing.md}`. The title is 16px semibold. Description is 14px muted. Hover washes 4% foreground over the fill. `interaction="lift"` swaps that wash for an 8% accent tint and a stronger accent border. The card does not move.

**`section-card`** is the published version. Background `{colors.surface-studio}`, 14px radius, 24px padding, and the soft shadow above. Hover shifts the border toward the accent.

| `variant` | Surface | Use |
| --- | --- | --- |
| `default` | Solid card fill without a shadow | Ordinary content and repeated panels |
| `elevated` | Solid fill with a small shadow (`shadow-sm`) | A lead panel that needs more depth |
| `glass` | Translucent fill with backdrop blur | Cards over visible media or decorative backgrounds |
| `gradient` | Theme primary and accent tones over the card fill | A highlighted group, such as portfolio skills |
| `subtle` | Muted fill with a softer border | Secondary or nested content |
| `ghost` | Transparent fill and border, no shadow | Quiet grouping that inherits the page surface |
| `outline` | Transparent fill, `border-border`, no shadow | Bordered panels on a tinted surface |

Set the surface with `variant`, then choose `layout` and `interaction` separately. The Skills grid uses `variant="gradient"`, `layout="plain"`, and `interaction="static"`. The category stays stationary while each skill tag handles its own hover effect. For cards built with `contentOptions`, set `contentOptions.variant` instead. The `appearance` prop adds another fill treatment, so combine it with `variant` only when the intended composition uses both.

Compare the [Card Variants story](http://127.0.0.1:6006/?path=/story/ui-cards-v2-card--variants) in light and dark before using glass or gradient for text-heavy content.

#### Input and textarea

`packages/ui/src/forms/input` and `packages/ui/src/forms/textarea`

Single-line fields are 36px by default, 44px with `density="comfortable"`, and 59px with `size="portfolio"`. The portfolio size uses the card surface and a larger radius. Enabled fields use a muted-foreground border, and invalid fields use the destructive border. Keyboard focus draws a 2px ring. Disabled fields use a subdued border and reduced opacity. Input shows an ellipsis for long text at rest and scrolls the text while editing. Textarea grows from a 64px minimum, or 107px for the portfolio size.

#### Settings row and file upload

`@shared/ui/settings-row` displays a title with an optional icon and description. Its switch variant keeps the 36 × 20px control beside the copy as text wraps and uses the title as the accessible name.

`@shared/ui/file-upload` pairs a labeled file chooser with a single-line filename and helper or error copy. The consuming form sets file constraints and handles validation and submission.

#### Dialog

`packages/ui/src/overlays/dialog`

Centered overlay at 40% black. The panel is `{colors.canvas}`, radius `{rounded.xl}`, a hairline, padding `{spacing.md}`, no drop shadow, max width 32rem. It fades and scales in over 200ms. The title is 18px semibold. The close control sits 16px from the top and right. Description text is 14px muted. Menus and popovers use the same flat panel.

#### Typography component

`packages/ui/src/typography`

Use the named variants instead of setting size by hand. `h1`–`h6` map to the table above. `body1` is `{typography.body}`. `body2` and `small` are 14px. `caption` and `overline` are 12px. Overline is uppercase with wide tracking. `code` sits on `{colors.muted}` with `{rounded.sm}` and 6px horizontal padding. Color options are `default`, `muted`, `primary`, `destructive`, `success`, `warning`, and `info`.

#### Layout

`packages/ui/src/layout/flex`

`Flex` is the layout primitive. Direction, gap, and alignment use the spacing scale (`xs` through `3xl`). `FlexRow`, `FlexCol`, and `FlexStack` are the row, column, and stacked column. Gap defaults to `{spacing.md}` when a stack does not set one. Published pages still use the two-column section grid: 250px sticky heading and a fluid content column.

### 06 Navigation and page chrome

#### Header

`packages/ui/src/navigation/header`

A floating glass bar, not a traditional full-width strip. The shell is `sticky top-0` with top padding, and the bar inside is at least 56px tall (`min-h-14`) with `{rounded.2xl}` corners, a hairline, a 65% card fill, `backdrop-blur-2xl`, and a soft diffuse shadow. Navigation links are 13px with `-0.01em` tracking, `{rounded.lg}`, and 55% foreground text. The active link takes a 9% primary wash, medium weight, and a primary-tinted label. The header CTA and menu trigger are 36px with 10px radius. Below 760px (container query) the CTA hides and gaps tighten; long navigation moves into a menu.

#### Footer

`packages/ui/src/navigation/footer`

A top hairline on a card fill, hidden in print. The main area is a responsive grid: two columns on narrow screens and a 12-column grid from 48rem, with `{spacing.lg}` column gaps and `{spacing.xl}` row gaps. Group headings are 12px, semibold, uppercase, with 0.08em tracking. Links are 14px muted with a 32px minimum tap height, underline on hover, and a visible outline on focus. Spacing uses semantic tokens only, and the last row clears the fixed assistant and navigation on narrow screens.

#### Published page chrome

The published page is not a second component library. It is the same type and accent, applied to a dark canvas.

- The header is the floating glass bar above, not a 78px bar. Sticky behavior and the published theme tokens are unchanged.
- The hero title uses the display clamp. One accent-colored period is the only decorative color in the headline.
- The supporting line is `clamp(21px, 2.6vw, 32px)`, weight 450, muted.
- Intro copy is 15px with line height 1.85, max 680px.
- Primary and secondary studio buttons are 46px tall, 13px semibold, 9px radius. Primary is accent fill with studio-canvas text. Secondary is surface fill with a hairline.
- Sections stack with a top hairline, 82px vertical padding, and a sticky 30px heading.

Navigation links follow the header recipe (13px). The language switch and profile menu reuse the same 13px, 10px-radius trigger.

### 07 Display and media components

#### FolderStack

`packages/ui/src/display/folder-stack`

Layered folder tabs. Selecting a tab brings its layer forward and dims the rest. Hover previews a tab without selecting it. A reset control (with an accessible `resetLabel`) clears the selection and returns the stack to its resting layers. Selection and reset must be reachable by keyboard.

#### Timeline

`packages/ui/src/display/timeline` and `section-timeline`

A left connector line with one marker per entry. Markers are small filled dots on the connector. The active or current entry takes the accent marker and stronger text. Items keep 16px padding and vertical rhythm. Connectors use the hairline color, never the accent.

#### Media

`packages/ui/src/display/media`, `iframe-preview`, `map`

Every external or embedded source defines five states: **preview** (stable aspect ratio, reserved height), **consent** (explain the third-party source and ask before loading), **loading**, **error** (message and safe retry or a link out), and **external source** (label the origin). Never stretch or crop screenshots until the UI becomes misleading. Map frames use the 400px, 12px-radius frame. Do not show blurred private screenshots in public cards.

#### Data display

`packages/ui/src/display/data-table`, `collection-view`, `layout/list`

Tables use semantic tokens with a hairline header, tabular numerals, and a sticky header when scrolling. Filters sit above the data and show active filters as removable tags. Lists reuse Card or Item rows. Every collection defines its **empty state**: an explanation, a clear action if allowed, and no fabricated records.

### 08 Chat and companion components

`packages/ui/src/chat`

The homepage composer sits beneath the capabilities strip at a maximum width of 800px. Use ChatComposer, a single rounded surface with one icon-only arrow action; its accessible name is Send message. Do not nest the old chat textarea panel in the homepage hero. StudioChatScreen provides the full-page conversation layout: a quiet workspace sidebar, a centered empty state, and a bottom composer once the conversation starts. Use semantic background, card, foreground, border and muted tokens, shared spacing and radius tokens, and a flat hairline surface. The mobile layout replaces the sidebar with an explicit workspace disclosure.

HeroSurface supplies the shared low-contrast orbit treatment when no image or video is configured. Authored media keeps its existing overlay behavior. Example gallery previews are rendered portfolio content, not lazy iframes.

Use `@shared/ui/cards`, `@shared/ui/button`, `@shared/ui/input` and `@shared/ui/textarea` in product compositions. Elevation and focus styling live in `packages/ui/src/cards/surfaces.css`, loaded with the foundation bundle. Cards use `interaction="lift"` by default for an accent-tinted hover wash and a stronger border. Use `interaction="static"` for a preview frame or nested surface that should stay on the plain card fill. Hover is limited to fine pointers, with matching focus-within border color. Reduced motion removes the hover wash and transitions.

Use `Card asChild layout="plain"` around an existing section or article to keep its semantics and page layout. Existing published palettes use the explicit `surface="portfolio"` adapter, which maps local card tokens without overwriting root shadcn tokens. New semantic screens use the default surface.

#### Chat contracts

- **Composer** (`chat-composer`): one rounded, flat hairline surface, an auto-growing field, and a single icon-only send action named "Send message". Disabled while sending.
- **Starters**: short prompt chips above or inside the empty state. They fill the composer. They do not send.
- **Bubbles** (`chat-bubble`, `chat-message`): user bubbles are right-aligned on a primary or card tint, assistant messages are left-aligned on the card fill. Show source and status labels honestly.
- **Typing and progress states** (`chat-indicator`): a quiet three-dot indicator that is announced to screen readers. Reduced motion shows a static indicator.
- **Companion** (`agent-companion`, `chat-launcher`): a floating launcher that opens the window. It never covers the footer's last row or primary actions on mobile.
- **Screen** (`studio-chat-screen`): sidebar, centered empty state, bottom composer once a conversation starts.

### 09 Sections and page compositions

#### Section library

Portfolio sections share one frame, `.library-section`, styled in `packages/ui/src/sections/section/sections.css`. A section does not invent its own palette. It uses the studio canvas, hairline, and accent.

**`library-section`** — Top hairline in `{colors.hairline-studio}`, 56px vertical padding. The heading is `clamp(28px, 3vw, 44px)` with line height 1.15. Body copy is muted with line height 1.8. Links are `{colors.accent}`. Alignment is left unless `data-alignment` is `center` or `right`. The content grid defaults to 3 columns and can be set to 1, 2, or 4 with `data-columns`. Below 700px the grid and masonry collapse to one column.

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

Templates are editorial compositions assembled from reusable sections. Each template has its own **independent brand identity** (palette, type pairing, imagery), expressed through `data-portfolio-theme` and section settings, not by forking shared components. A template never copies a shared control: it composes `packages/ui` components and sections, and it adds only a layout and art direction. Template starters live in `services/pageforge/block-templates.ts`.

The [Editorial Portfolio starter](packages/lib/src/services/pageforge/portfolio-starter.ts) uses PageForge's cover, split and flow layouts. The Split layout keeps the aside in view while the main content scrolls when the page container is at least 48rem wide. Below that width, the aside follows the main content in reading order.

#### App templates

| Surface        | Composition                                                           |
| -------------- | --------------------------------------------------------------------- |
| Studio editor  | Navigation, workspace title, status, toolbar, editor and live preview |
| Fitness OS     | Agenda or calendar, task rows, detail drill-down                      |
| Marketing home | The V12 order in the experience hierarchy above                       |

#### Using it

- Reach for `packages/ui` components before adding a one-off control.
- Keep one accent on a page. Cyan is the product accent. Red is for contrast marks and destructive actions.
- Use the spacing and radius tokens. Do not invent a third radius for a button.
- Keep cards, dialogs, and menus flat. Solid buttons use the inset highlight; text, ghost, and outline actions stay flat.
- Swap brand with `data-brand` and theme with `data-theme`. Do not hard-code a new hex for a one-off screen.

## Do's and Don'ts

### 11 Responsive, accessibility and interaction rules

#### Responsive layout and density

Use existing breakpoints and available CSS variables as the source of truth. For new compositions, target:

| Width | Gutters | Layout |
| --- | --- | --- |
| 320–639px | 16px | One-column content; horizontal tabs scroll with visible affordance; drawers for long navigation |
| 640–1023px | 24px | Flexible two-column cards where readable; editors switch between stacked/toggleable preview |
| 1024–1279px | 32px | Side navigation + workspace, bounded content |
| >=1280px | 40px | Limit reading/content width to ~1200–1280px; avoid infinitely stretched text |

Maintain the existing **4px base scale and Compact / Comfortable / Spacious presets**; do not replace them with an incompatible 8px-only spacing model. Composition gaps should generally use multiples of 8px, with 4px for small icon/label alignment. Desktop marketing sections may use the existing 82px published-page rhythm. Prefer 44px usable touch targets for primary mobile interactions; the 24–36px compact controls documented above remain appropriate in dense desktop toolbars when their tap targets are enlarged on touch layouts. Use tabular numerals for hours, workout reps, prices and analytics.

Image handling: avatar 1:1, portfolio/feature preview 16:9 or contained original ratio, card preview 4:3 or 16:9 consistently within its grid; never stretch or crop screenshots to the point that their UI becomes misleading. Reserve media height before loading. Do not show blurred private screenshots in public gallery cards.

#### Motion and interaction language

The established quiet 160ms hover wash and 200ms dialog animation remain the default. **Framer Motion is already a workspace dependency**, but is optional per screen. Use motion sparingly:

- Card hover: background/border accent and, when warranted, an additional subtle 2px visual lift over 160–220ms. Keep nested buttons independently reachable; avoid combined hover effects that obscure labels.
- Section entrance: opacity + 8–12px translation over 220–320ms, once when relevant; no page-wide cascade of dozens of animated controls.
- Dialogs/drawers: focus trapped and restored; no animation that delays interaction. Keyboard Escape closes dismissible overlays.
- Theme switching: no flash of incorrect appearance across route changes; changing palette must not silently reset density or radius settings.
- Calendar/task interactions: direct and predictable drag/drop indicators; completion status is readable without relying on bounce, confetti or color alone.
- Under `prefers-reduced-motion: reduce`: remove decorative transforms, parallax, scroll reveals and autoplay; preserve clear instantaneous state changes. On touch devices, never hide a mandatory action behind hover.

Use the existing component and palette semantics from the sections above, not new one-off CSS colors. WCAG AA contrast targets: 4.5:1 for normal text, 3:1 for large text and relevant non-text UI boundaries. Keyboard focus must be visible on both dark studio and light component canvas, ideally using the established outline/ring tokens. Preserve zoom usability at 200%, including dialogs and mobile navigation.

#### Theme and state matrix

Test these as _independent_ dimensions: foundation appearance (light/dark/system), brand palette (`data-brand`), density, radius/text scales, and published portfolio RGB theme (`data-portfolio-theme`). Do not overwrite publication-specific palettes via the editor's component theme. Read [Tailwind and theme reference](docs/reference/tailwind.md) and [style architecture](packages/ui/src/styles/STYLES.md) before editing the token pipeline.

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

1. Look up [`packages/ui/CATALOG.md`](packages/ui/CATALOG.md), then inspect the matching exports in `packages/ui/package.json`. Prefer existing controls such as `@shared/ui/button`, `@shared/ui/cards`, `@shared/ui/page-shell`, `@shared/ui/site-header`, `@shared/ui/carousel`, `@shared/ui/empty-state`, `@shared/ui/skeleton`, `@shared/ui/dialog` and `@shared/ui/theme`.
2. Build new shared primitives under `packages/ui/src/{actions,cards,core,forms,feedback,layout,navigation,display,overlays,chat,sections}` as appropriate. Put token definitions under `packages/theme/src/tokens`; do not duplicate global styles in apps.
3. Put MyDevStudio-only screen composition in `apps/my-dev-studio/views/<domain>`, Studio assistant/published section composition in `packages/assistant` when shared. Follow [conventions](docs/conventions.md) and each app's AGENTS.md.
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
