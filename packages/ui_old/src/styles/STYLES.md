# `@shared/ui` styles

**Canonical overview:** [DESIGN.md — Stylesheet architecture](../../../../DESIGN.md#02-stylesheet-architecture-and-mandatory-styling-policy) at the repo root.

This folder composes the UI v1 entry points. Both UI versions import [the shared foundation](../../../theme/src/foundation.css). Paths starting with `tokens/` in the table below are relative to [the theme source](../../../theme/src).

- **Storybook / tokens only:** `@shared/ui/foundation.css`
- **Full app:** `@shared/ui_old/app.css` (`@shared/ui_old/globals.css` is the same file)
- **Tokens:** `@shared/theme/tokens.css`. The v1 exports `@shared/ui_old/tokens/index.css` and `@shared/ui_old/shadcn.css` load the same sheet.
- **Foundation:** `foundation/` (Tailwind aliases, RGB adapters, motion)

Component, portfolio, chat, fitness, and Storybook demo styles live next to the components that load them. The app entry still pulls in `src/styles/portfolio/bundle.css`. Shared control surfaces live in `src/cards/surfaces.css`.

## Color variable ownership

| Figma concept | CSS source | Example |
| --- | --- | --- |
| Brand primitive | `tokens/color/primitives.css` (brand ramps), `tokens/color/platform.css` (Platform primitives) | Figma `platform/dark/primary` supplies `--clr-platform-dark-primary-rgb` |
| Semantic role by brand and mode | `tokens/color/palettes.css` | Platform Dark `--primary` uses that primitive |
| Published portfolio theme | `foundation/platform-rgb.css` and `portfolio/bundle.css` | The runtime preset supplies background channels. Cards and popovers read the resulting `--card` |
| Product or Tailwind alias | `foundation.css`, `foundation/theme-aliases.css`, and `tokens/color/tailwind.css` | `--surface` and `bg-card` both use `--card` |

The published palette data lives in `@shared/types/portfolio/themes`, where server rendering and preview code can also use it. After editing a default surface or accent there, run `pnpm --filter @shared/ui_old generate:portfolio-tokens` to refresh `packages/theme/src/tokens/color/portfolio.css`. The token test checks that they agree.

Edit a shared color in its primitive. Change a role assignment when a mode uses a different primitive. Components consume the role. The default portfolio Dark and the Platform Dark brand have separate source colors.

The full app loads the document reset and browser defaults once. Section renderers load their presentation CSS through their shared styles. The template editor, work media, hero block, theme toggle, and appearance options load their own rules. The standalone `@shared/ui_old/components.css` and `@shared/ui_old/sections.css` entries are available to CSS-only consumers.

For Figma parity, compare the rendered role in the intended mode. For example, Platform Dark `primary` resolves to `#76e0eb` and the decorative `platform/dark/orbit` resolves to `#5dd9ea`. The library also has component-level roles such as `components/typography/success-text`. A picker swatch establishes one sample color. Check the full palette and its modes separately in [Tokens & Themes](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1173-1040).
