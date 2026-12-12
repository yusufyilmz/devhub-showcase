# Theming: tokens and user customization

Everything a user sees must be paintable by the user's appearance choices. That works only when components read **semantic tokens**. This file maps the pipeline so a new component plugs into it instead of around it. Token sources live in `packages/theme/src/tokens` (see [STYLES.md](../../../../packages/ui_old/src/styles/STYLES.md) and [DESIGN.md](../../../../DESIGN.md#02-stylesheet-architecture-and-mandatory-styling-policy)).

## The pipeline

```text
User choice (Appearance dialog, account preferences)
  └─ useThemeStore (@shared/runtime/user): activeMode + themePreferences, validated against themeOptions (@shared/config/theme)
      └─ themeBootstrapScript / ThemeProvider write data-* attributes on <html> before paint
          └─ CSS layers turn attributes into variables
              ├─ foundation/platform-rgb.css   --bg-rgb, --surface-rgb, --text-rgb, --muted-rgb, --border-rgb, --accent-rgb …
              │                                 by data-theme (light/dark), data-accent (17), data-portfolio-theme (8)
              ├─ portfolio/bundle.css          maps those channels to semantic tokens on platform pages
              │                                 (data-platform="mydevstudio", no data-brand)
              ├─ tokens/palettes.css           17 data-brand palettes × light/dark write semantic tokens directly
              ├─ tokens/appearance.css         radius, spacing, border, shadow, font, weight, tracking, scale, blur, motion
              └─ tokens/tailwind.css           @theme inline: semantic tokens → Tailwind utilities
                  └─ components use bg-background, text-foreground, border-border, text-primary, rounded-*, gap-md …
```

## The dimensions a user can change

| Dimension | Attribute | Values | Effect |
| --- | --- | --- | --- |
| Color mode | `data-theme` (+ `.dark`) | light, dark (system resolves to one) | Every token |
| Palette / accent | `data-accent` on platform pages, `data-brand` elsewhere | 17: white, sand, gray, slate, red, orange, yellow, moss, green, emerald, aqua, cyan, blue, indigo, violet, magenta, pink | `--primary`, `--ring`; `data-brand` repaints all surfaces |
| Portfolio theme | `data-portfolio-theme` + `--portfolio-*` inline vars | 8: studio, paper, graphite, bloom, gloom, ink, dune, harbor (`packages/types/src/portfolio/themes.ts`) | Surfaces, text, borders, display font, heading weight, radius |
| Density | `data-spacing` | compact … spacious | `--spacing-xs` … `--spacing-3xl` |
| Shape | `data-radius`, `data-border` | square … pill; none … thick | `--radius-scale`, `--border-width` |
| Depth | `data-shadow`, `data-blur`, `data-surface` | none … dramatic; filled, translucent | `--shadow-level`, blur and surface treatment |
| Type | `data-font`, `data-weight`, `data-tracking`, `data-scale` | sans, serif, mono; light … bold; tight, wide; 90 … 110 | Body font, weight, letter spacing, `--text-scale` |
| Motion | `data-animation`, `data-transition`, `data-ease` | none … bouncy | Durations and easing; reduced motion still wins |

`--portfolio-accent-*` from `getPreviewAccent()` is the accent for framed previews; `.home-preview-browser[data-preview-accent]` maps it to `--primary` inside the frame.

## Customizer surfaces

- `@shared/ui_old/theme` **`AppearanceOptions`**: the in-app "Make yourself at home" dialog behind the header palette button. Real user-facing customization; writes `useThemeStore`.
- `@shared/ui/theme-customizer` **`ThemeCustomizer`**: the full grouped customizer (Color, Font, Size, Surface, Motion) used in Storybook to exercise every dimension.
- `@shared/ui_old/customizers` **`ComponentCustomizer`** / `ButtonCustomizer`: a props playground for one component with a live preview, a code panel and light/dark toggle. Use it to check that a new component's variants respond to tokens.

## Rules for new UI

1. Read only semantic tokens: `--background`, `--foreground`, `--card`, `--muted`, `--muted-foreground`, `--secondary`, `--primary`, `--primary-foreground`, `--border`, `--input`, `--ring`, `--destructive`, plus `--spacing-*`, `--radius*`, `--shadow-*`, `--text-*`. Prefer the Tailwind utilities generated from them.
2. Derive tints with `color-mix(in srgb, var(--primary) 20%, transparent)`; never pick a new hex.
3. New palette or theme values go into the token layer (`palettes.css`, `platform-rgb.css`, `themes.ts`), and into `themeOptions` so the customizer and bootstrap validate them.
4. Previews of other themes use `getPortfolioThemeVariables` / `getPreviewAccent` in a `.home-preview-browser[data-portfolio-theme]` or `.theme-preview` frame.
5. Verify a new component in at least: light, dark, one other palette, one portfolio theme, compact and spacious density, pill and square radius. `ThemeCustomizer` in Storybook covers all of these.
6. Tailwind generates utilities only for files listed in `@source` in `styles/foundation.css`. When code moves to a new folder, add the folder there, or its classes silently disappear.

Known debt: a few older rules (for example `.home-style-demo` swatches in `home.css`) still use hex values. Convert them when you touch that code; do not copy them.
