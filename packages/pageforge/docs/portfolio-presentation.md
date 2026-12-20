# Portfolio presentation

Use this guide when a published portfolio and its preview differ. Start with the same saved section, template, theme, mode and available width. For authored backgrounds and cards, see [section surfaces](section-surfaces.md). For persisted data, see the [composition contract](section-contract.md).

## Page palette

The host loads `@mydevstudio/ui/foundation.css` once and adds `@mydevstudio/ui/portfolio/styles.css` for the portfolio. The [portfolio stylesheet](../../../public-packages/ui/src/portfolio/layouts/portfolio.css) maps the page’s RGB channels to semantic roles on a light or dark root with `data-portfolio-theme` or `data-platform="mydevstudio"`. Setting an explicit `data-brand` or `data-theme` bypasses that fallback.

If an editor preview changes color when you switch Studio themes, inspect the preview’s root and inherited attributes. Check the same page in the public renderer. Preserve the author’s palette, navigation and reading order across both.

## Section frame

The [presentation stylesheet](../../../public-packages/ui/src/sections/section-presentation.css) defines the following defaults for `.library-section`. A section can supply its own heading variant or layout.

| Element | What to check |
| --- | --- |
| Frame | A top hairline and `3.5rem` vertical padding separate adjacent sections. Anchored sections with `data-section-type` leave 100px of scroll margin. |
| Heading | A direct `h2` without a heading variant uses `clamp(27px, 3vw, 42px)`, line height 1.15 and a `1.5rem` bottom margin. |
| Body | Paragraphs use muted foreground with line height 1.8. Text links are underlined. Links rendered as buttons keep their control styling. |
| Grid | The default is three columns. `data-columns` can select one, two or four. The gallery and section grids collapse at 700px and below. Check the [view rules](../../../public-packages/ui/src/sections/core/section-views.css) for row and column overrides. |
| Media | Team and profile images crop to a circle up to 180px wide. Client logos keep their full image in a 120px-high area. |
| Long content | Text wraps inside the frame. Preformatted code scrolls within its own surface. Check long URLs and filenames at 320px. |

## Services layouts

Resize the **section container** when testing [Services](../../../public-packages/ui/src/sections/services/services-section.css). A wide browser can still have a narrow editor preview.

- Below 32rem, check the introduction and stacked cards in reading order.
- At 32rem, a grid with more than one column uses two cards per row.
- At 48rem, the numbered editorial list places its number, heading and description alongside one another.
- At 64rem, three-column Cards places the introduction beside stacked cards. Gallery and four-column grids use their configured count.

Compare the narrow and wide examples with the [inventory](section-builder-inventory.md) before changing a shared frame.
