# Visual direction

The deployed homepage at <https://mydevstudio.vercel.app/> is the quality bar. Open it in the same appearance and viewport as your change and compare. [DESIGN.md](../../../../DESIGN.md) holds the token and component rules; this file explains the character those rules produce.

## The character

Refined and restrained. It should feel like a calm, premium design tool: confident typography, generous whitespace, one clear primary action per region, framed product previews and quiet feedback.

| Element | How the live site does it | Source to reuse |
| --- | --- | --- |
| Hero | Aurora background (soft radial light, dotted texture, slow motion), huge tight display headline (~80–90px, negative tracking), mono uppercase eyebrow with a glowing dot, short muted lede, one filled primary button and one text link, small check-mark notes | `HomeHeroSection`, `HeroBlock` landing variant, `Background effect="aurora"` |
| Section intro | Mono eyebrow, two-line H2 where the second line is a muted/accent tint, short description column | `.home-section-intro`, `.home-eyebrow` |
| Product previews | Framed "browser" with chrome dots and URL, real-looking content: navigation, identity, imagery, CTA. Themed by a real portfolio theme and accent | `PortfolioPreview`, `ExampleThumbnail`, `.home-preview-browser[data-portfolio-theme]` |
| Feature cards | Accent-backdrop cards in a masonry grid; each has one focal visual (URL bar, theme swatches, CV file icon) and a reveal/expand for details | `HomeFeaturesSection`, `Card backdrop="accent"`, `RevealCard`, `Masonry` |
| Section explorer | Searchable picker beside a live preview rendered by the production section renderers with fixtures | `HomeLibrarySection`, `LibraryPicker`, `LiveSectionPreview` |
| FAQ | Two columns: big title left, bordered disclosure rows right, keyboard accessible | `HomeFAQSection` / `FAQBlock` |
| Rhythm | ~1200px content width, ~80px section padding, layered surfaces with fine borders and soft shadows | `home.css`, layout tokens |
| Color | Teal primary on cool light canvas; deep navy in dark. Accent used sparingly | Semantic tokens only |

Published sample sites (restaurant, blog, shop, services) have their own personality: editorial serif type, real photography, menus with prices, product grids. Studio screens are compact: sidebar, breadcrumb, bold page title, bordered cards, one dark primary action.

## Theme rules

The full token pipeline and every user-adjustable dimension are in [theming](theming.md).

- Platform surfaces use semantic tokens (`--background`, `--card`, `--foreground`, `--muted-foreground`, `--border`, `--primary`) and follow light/dark/system, palette, density and radius settings.
- Sample site and theme previews use `getPortfolioThemeVariables(theme)` and `getPreviewAccent(accent)` inside `.home-preview-browser[data-portfolio-theme]`, so they follow the page's light/dark mode too.
- Published sites follow the site's own published theme, independent of the Studio theme.
- Raw palette values live only in the token layer (`packages/ui/src/styles/tokens`, `packages/types/src/portfolio/themes.ts`). Fictional media files (SVG/photos) may contain their own colors.

## Anti-patterns (seen in review, do not repeat)

- Replacing a styled composition with new bare markup plus an ad-hoc stylesheet. Result: "basic and ugly" sections next to a polished page.
- A second hex palette in a component stylesheet instead of the theme functions. Result: previews ignore the visitor's theme.
- "Previews" that are only a heading and a few text lines, or color panels with a label. Every preview needs navigation, representative content and media.
- Native `<button>`, `<input>`, `<details>` controls. Reuse the matching `@shared/ui` control such as `Button`, `Input`, `Toggle`, `RevealCard` or `Accordion`.
- Removing existing sections or features without saying so.

## Evidence

Capture the changed regions at 1440×900 and 375×812 (plus a 768px check), in light, dark and one alternate palette or portfolio theme, in English and Turkish. Put them side by side with the live site's equivalent region. A passing build or unit test does not prove a visual result.
