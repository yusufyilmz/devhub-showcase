# @mystudio/ui

## 4.0.0

### Major Changes

- 220acb7: `PageHeader` and `PageFooter` no longer contain the MyStudio brand or copy, so any app can use them. `PlatformLayout` and `StudioLayout` supply it and keep their props.
  
  - `PageHeader` needs a `brand` in place of `homeHref`. It also takes `menuGroups`, `navigationEnd`, `linkAs`, `closeLabel`, `className`, `barClassName` and a `current` flag on each link. Without links it shows no menu button.
  - `PageFooter` needs a `brand` in place of `homeHref`. Use `groups` for `footerGroups`, `action` for `createHref`, and `description`, `navigationLabel` and `credit` or `copyright` for `footerLabels`. It also takes `themeLabels`, `settings`, `className` and `contentClassName`.
  - `MobileMenu` takes a `closeLabel`. `PlatformLayout` and `StudioLayout` take `labels.closeMenu`.

### Patch Changes

- 2ebf150: Restore the orbit backdrop in `ChatWindow` (now without card border and shadow), the hover tint on lifted cards, and hover highlighting in `ThemeDemoBlock` and `LibraryBlock`.

## 3.0.0

### Major Changes

- 1a94455: The Platform and Studio layouts now compose the shared `PageHeader`, `PageMain` and `PageFooter`. `PlatformLayout`, `StudioLayout`, `StudioPage` and `StudioPageHeading` keep their import paths and props.
  
  - `PlatformHeader` and `StudioHeader` are removed. Use `PageHeader` from `@mystudio/ui/header`.
  - `PlatformFooter` and `StudioFooter` are removed. Use `PageFooter` from `@mystudio/ui/footer` and pass `language` where you passed `footerLanguage`.
  - `StudioHeading` is removed. Use `StudioPageHeading`, which takes the same props.
  - The matching `Props` types are removed. Use `PageHeaderProps` and `PageFooterProps`.

## 2.3.0

### Minor Changes

- ccc22b9: Add the `brandReplacesTheme` option to `ThemeProvider`, `applyDocumentTheme` and `themeBootstrapScript`: a chosen brand without a chosen theme removes `data-theme` and sets `data-brand`. It is off by default. `ThemeProvider` no longer requires `accent`.
- ccc22b9: Add the `labels` prop to `ThemeModeSwitch` for translated group and mode names. The English names stay the default.

## 2.2.0

### Minor Changes

- 5e89385: Add the `eclipse`, `folded-light`, `portfolio-halo` and `home-orbit` effects to `Background`, `Card` and page backgrounds.
- de092e7: Refactors
- de092e7: Add `@mystudio/ui/page-shell`: the document frame that apps share. Pass the language, mode, theme attributes, an optional boot script, structured data and `background` (any `Background` settings, drawn behind the page), and wrap your providers as children.
- cf4d5fc: Add `@mystudio/ui/theme/document`, which applies a theme and saved choices to the page (`applyDocumentTheme`, `themeBootstrapScript` with the host's storage key and version), and `useIsMobile` at `@mystudio/ui/is-mobile`. Export `cleanThemePreferences`, `themePreferenceAliases` and the `ThemePreferences` type from `@mystudio/ui/theme/appearance`.
- 5e89385: `Notifications` takes translated `copy` (including the unread text), `seeAllHref`, an item `href` and a polite `notice` area. Defaults look and behave as before.
- 5e89385: Add `@mystudio/ui/notification-inbox` (`NotificationInbox`, `NotificationMarkAll`, `PendingFieldset`, `FocusOnMount`), the `useBrowserOnline` and `useNotificationRefresh` hooks on `@mystudio/ui/notifications`, and `unreadBadge="count"` for the bell.
- cf4d5fc: Add `ToastProvider` and `useNotification` to `@mystudio/ui/toast`. The provider holds the current notification and the show and close actions; place a `ToastViewport` inside it to draw the toast.
- 5e89385: Add `PageMain` to `@mystudio/ui/page-shell` and `StudioPage` to `@mystudio/ui/studio` for one main landmark with shared widths, heading and an optional page background. `PlatformLayout` accepts `background`.
- 5e89385: Add `@mystudio/ui/theme/provider` (`createThemeStore`, `ThemeProvider`, `useThemeAccount`, `useThemeSync`, `useThemeSettings`) and the saved theme record helpers in `@mystudio/ui/theme/document`. Add `AppearanceConfigProvider` to `@mystudio/ui/appearance` for translated panel, dialog and toggle text and hidden settings, `closeLabel` on `DialogContent` and `clearLabel` on `SearchBar`.

  `MouseCircle` now follows the `effect-allow-pointer-effects` setting: it is hidden when pointer effects are off, including through reduced motion or a "none" transition or animation choice.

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
