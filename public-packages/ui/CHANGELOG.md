# @mystudio/ui

## 2.1.0

### Minor Changes

- 9b93e8f: Add the marketing-page compositions: `feature-block`, `library-block`, `showcase-block`, `theme-demo-block`, `site-mockup`, `portfolio-demo` and `preview-theme`; `HeroBlock layout="hero-orbit"`; `Section layout="landing"`; `Button size="landing"`; and `SectionHeading variant="landing"`.
  
  `FAQBlock variant="landing"` now styles itself (it needed app CSS before) and shows answers as `FAQList` cards instead of an accordion. It also accepts an `accent` line.
  
  `SectionHeadingVariant`, the button sizes and `SectionLayout` each gain a value; add it to any exhaustive map over these types.

## 2.0.0

### Major Changes

- 549bad7: The `./portfolio`, `./portfolio/appearance`, `./portfolio/catalog` and `./portfolio/controls` import paths are removed. Import from the new paths instead: `portfolio-appearance`, `portfolio-chrome`, `portfolio-layouts`, `portfolio-sections`, `portfolio-languages`, `portfolio-preview`, `portfolio-controls`, `section-catalog`, `cv`, `cv-fields`, `jobs`, `editor-workspace`, `publication`, `revision-history` and `draft-recovery`. `./portfolio/styles.css` is unchanged.

### Minor Changes

- 549bad7: Portfolio theme colors, corner radius and title font now come from CSS. Set `data-portfolio-theme` on any element to show a theme, and `data-preview-accent` to show an accent. `ThemeChoices` and `PalettePicker` options accept `attributes` for this.

## 1.1.0

### Minor Changes

- a25058f: `@mystudio/ui` now includes its component catalog. `devtools catalogs --ui` copies it into `UI-CATALOG.md` when the UI package is installed from npm, and keeps text outside the `component-catalog` markers.

## 1.0.0

### Major Changes

- 42a217f: Initial package versions

## 0.4.0

### Minor Changes

- c74c558: Restructure

## 0.3.0

### Minor Changes

- e76407e: Add optional canvas zoom controls and responsive sticky columns to the shared page preview. Keep preview zoom separate from the authored layout. Add the Amarena, Riviera, Canopy and Kiln appearance presets and their semantic theme colors. Let site previews isolate their appearance from Studio, and honor the selected spacing inside filtered collections. Support approved motion backgrounds with an accessible playback control, reduced motion and a still poster fallback.
- 132cd71: Expose shared section frames, categorized templates and the portfolio layouts and controls used by PageForge. Existing section component imports keep working. Share `MoveButtons` and the immutable `moveItem` helper through the sortable list entry.

  Reuse shared form fields, tabs, carousels, cards and steps in section templates and portfolio editors. Support visible labels on select fields, rich content in read-only steps, links in wizard steps and accessible labels on carousel controls.

### Patch Changes

- 71c3dd4: Load the stylesheets that services, pricing, certification, newsletter, testimonial and theme preview components use, so they render styled without a host import.

## 0.2.1

### Patch Changes

- e9f36df: Update changesets

## 0.2.0

### Minor Changes

- a13d487: Add the Breadcrumb components at `@mystudio/ui/breadcrumb` and ship compiled UI modules, type declarations and styles. Update repository paths for the public UI and services packages.
