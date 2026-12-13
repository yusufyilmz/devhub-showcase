# MyDevStudio Figma handoff · 13 December 2026

This checklist covers the UI changes made in code during the session. **Figma is unchanged.** Tick each box after updating the design and checking its instances. Start with the shared styles, then components, then pages.

Run `pnpm storybook` from the repository root. Open the [MyDevStudio library](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1174-1041) beside the linked stories. Figma links below point to existing targets or reference frames. Some Theme stories retain `ui-editors` in their URLs.

## 1. Foundations and shared actions

- [ ] **Elevation.** Apply the shared small shadow as the resting minimum on raised surfaces and controls. Include cards, buttons, tabs, navigation items, inputs, toggles, menus, tooltips, dialogs, sheets and picker tiles. Keep stronger shadows and visible focus rings. Respect the active shadow preference. Leave plain layout wrappers and text flat. Compare [shadow contrast](http://localhost:6006/?path=/story/ui-theme-theme-scope--shadow-contrast) with the [surface rules](../../packages/theme/src/foundation/surfaces.css).
- [ ] **Themes.** Compare [interface themes](http://localhost:6006/?path=/story/ui-theme-theme-scope--interface-themes) and [independent previews](http://localhost:6006/?path=/story/ui-theme-theme-scope--independent-previews). Check typography, radius, spacing, brand, companion color and shadow together. A nested preview can show its own theme while the surrounding controls retain theirs.
- [ ] **[Toggle](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=240-4069) and ToggleGroup.** Match [toggle variants](http://localhost:6006/?path=/story/ui-actions-toggle--all-variants), [labeled controls](http://localhost:6006/?path=/story/ui-actions-toggle--label), [single](http://localhost:6006/?path=/story/ui-actions-toggle-group--single) and [multiple selection](http://localhost:6006/?path=/story/ui-actions-toggle-group--multiple). Show pressed, unpressed, focused and disabled states. The code uses Radix for interaction.
- [ ] **[SegmentedControl](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=795-13575).** Compare [all variants](http://localhost:6006/?path=/story/ui-actions-segmented-control--all-variants) and [grouped buttons](http://localhost:6006/?path=/story/ui-actions-segmented-control--toggle-group-presentation). Keep selection distinct from keyboard focus. Show how disabled options are skipped.
- [ ] **Link.** Match [default, muted and plain variants](http://localhost:6006/?path=/story/navigation-link--variants) and the [external arrow](http://localhost:6006/?path=/story/navigation-link--external). Show hover and keyboard focus. Local routes use Next.js. External destinations, downloads and fragment links use native anchors.

## 2. Page structure, header and footer

Use these names for Figma pages and compositions. Existing URLs stay the same.

| Area | Ownership | Compare |
| --- | --- | --- |
| Platform Pages | MyDevStudio product pages, including home, legal and authentication. Some require sign-in. | [Visitor](http://localhost:6006/?path=/story/ui-platform-layout-platform-layout--visitor), [signed in](http://localhost:6006/?path=/story/ui-platform-layout-platform-layout--signed-in), [Turkish](http://localhost:6006/?path=/story/ui-platform-layout-platform-layout--turkish) |
| Studio Pages | The signed-in workspace, including editors, applications and settings. The username edit route belongs here. | [Workspace](http://localhost:6006/?path=/story/studio-layout-studiolayout--workspace), [editor](http://localhost:6006/?path=/story/studio-layout-studiolayout--editor), [Turkish](http://localhost:6006/?path=/story/studio-layout-studiolayout--turkish) |
| Site Pages | User-authored experiences, including public, private, protected and unpublished sites. | [Portfolio footer](http://localhost:6006/?path=/story/ui-layout-footer--portfolio). This session defined the category and built the Platform and Studio layouts. |

- [ ] **[Header](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=713-5616).** Keep the translucent rounded surface. Add a fine brand-colored lower edge with a bright center fading toward both ends and a broader glow below. Use the [header surface values](../../packages/ui/src/layout/header/surface.ts) to match the falloff. Check dark mode and a different brand.
- [ ] **PlatformLayout.** Compose [PlatformHeader](http://localhost:6006/?path=/story/ui-platform-layout-platform-layout--header) and [PlatformFooter](http://localhost:6006/?path=/story/ui-platform-layout-platform-layout--footer). Include brand, centered section links, language, theme mode, sign-in or My Studio action and optional account menu. Check the narrow menu and longer Turkish labels.
- [ ] **StudioLayout.** Compose [StudioHeader](http://localhost:6006/?path=/story/studio-layout-studiolayout--header) with workspace links, optional search and tools, examples, help and theme mode. Include [StudioFooter](http://localhost:6006/?path=/story/studio-layout-studiolayout--footer) and an editor composition with the footer hidden.
- [ ] **[Footer](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=713-5815).** Preserve the newer styling. Compare [all variants](http://localhost:6006/?path=/story/ui-layout-footer--all-variants), [saved portfolio](http://localhost:6006/?path=/story/ui-layout-footer--saved-portfolio) and [mobile](http://localhost:6006/?path=/story/ui-layout-footer--mobile). Cover owner or product identity, description, grouped links or custom navigation, Explore and contact links, optional action and platform invitation, credit or copyright, language and theme settings. Check missing optional content and stacked mobile rows.

The [root PageShell](../../packages/ui/src/layout/page-shell/PageShell.tsx) handles document setup and providers once. [ThemeScope](../../packages/ui/src/theme/theme-scope/ThemeScope.tsx) scopes appearance. [Runtime storage](../../packages/runtime/src/storage/themeStorage.ts) owns saved preferences. Keep shared components independent of page ownership.

## 3. Appearance and pickers

- [ ] **Collections → Steps.** Use [all variants](http://localhost:6006/?path=/story/ui-collections-steps--all-variants) and [icons](http://localhost:6006/?path=/story/ui-collections-steps--with-icons). Retain the Timeline-style connectors. Support numbers or icons, optional descriptions, current and disabled states, and read-only or interactive lists.
- [ ] **Theme → [AppearanceDialog](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1535-7142) and [AppearanceOptions](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1535-6421).** Compare [wide light](http://localhost:6006/?path=/story/ui-editors-appearance-appearance-dialog--wide-light), [compact dark](http://localhost:6006/?path=/story/ui-editors-appearance-appearance-dialog--compact-dark) and [options](http://localhost:6006/?path=/story/ui-editors-appearance-appearance-options--playground). Keep the smaller-radius search field and Reset appearance button together above the settings. Stretch the icon steps down the wide sidebar. Show Theme, Color, Font, Size, Surface, Motion and Effects. Check the current step, filtered results and live preview. The large dialog width changed from `max-w-2xl` to `max-w-3xl`.
- [ ] **Theme → [PalettePicker](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-6430).** Match the [interface theme grid](http://localhost:6006/?path=/story/ui-editors-palette-picker--interface-theme) inside Appearance. Include Default with a reset symbol, an Aa sample, paired colors, a label, preset-specific type and corner treatment, and a tinted selected tile with a brand outline. Keep the Light, Dark and System cards separate from theme presets.
- [ ] **Theme → ColorPicker.** Use the shared [brand](http://localhost:6006/?path=/story/ui-theme-color-picker--brand) and [companion](http://localhost:6006/?path=/story/ui-theme-color-picker--companion) choices, including inherited Default. Compare [keyboard focus](http://localhost:6006/?path=/story/ui-theme-color-picker--keyboard) with selection. ColorPicker supplies theme-aware choices to PalettePicker.
- [ ] **Theme → [ThemePicker](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-6590) and [ThemeCustomizer](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-11567).** Group these with the other theme controls. Check [theme options](http://localhost:6006/?path=/story/ui-theme-theme-picker--theme-options), [independent scopes](http://localhost:6006/?path=/story/ui-theme-theme-customizer--independent-scopes) and [compact layout](http://localhost:6006/?path=/story/ui-theme-theme-customizer--compact). The code moved out of Editors.

## 4. Layout → EditorToolbar

- [ ] Update the [toolbar master](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-24180) against [reviewed save states](http://localhost:6006/?path=/story/ui-layout-editor-toolbar--reviewed-save-states). Top left holds the document name and a small status icon. Top right holds Add page, Save and Preview in that order. Use plus, save and eye icons. Remove the earlier text pill and divider.
- [ ] Center the [page buttons](http://localhost:6006/?path=/story/ui-layout-editor-toolbar--page-navigation) in a second row. Only the current page gets the tint and underline. Show switching pages, adding a page, [no page row](http://localhost:6006/?path=/story/ui-layout-editor-toolbar--without-pages) and a [long translated name](http://localhost:6006/?path=/story/ui-layout-editor-toolbar--narrow-translated-title).
- [ ] Match the [save lifecycle](http://localhost:6006/?path=/story/ui-layout-editor-toolbar--save-lifecycle). Use one spinner beside the name. Keep full labels available on hover and in screen-reader announcements. Save also disables when no handler is supplied.

| State             | Icon beside the name                     | Save action               |
| ----------------- | ---------------------------------------- | ------------------------- |
| Draft             | Muted document and pencil                | Save                      |
| Unsaved changes   | Warning-colored pencil                   | Save                      |
| Saving            | Brand spinner, respecting reduced motion | Disabled                  |
| All changes saved | Success check in a circle                | Disabled                  |
| Save failed       | Error cross in a circle                  | Retry with circular arrow |
| Newer revision    | Warning triangle in the error color      | Disabled                  |

## 5. Components moved out of Editors

The public imports stayed the same. Keep the existing Figma masters available. If reorganizing them later, preserve their instances, variants, overrides and prototype links.

- [ ] **Displays → [SitePreview](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1411-2239).** Match [wide](http://localhost:6006/?path=/story/ui-displays-site-preview--wide), [compact portfolio](http://localhost:6006/?path=/story/ui-displays-site-preview--compact-portfolio) and [compact CV](http://localhost:6006/?path=/story/ui-displays-site-preview--compact-cv). Keep the browser frame, address, Portfolio and CV tabs, caption and optional footer. The older homepage already uses this component. The refreshed examples borrow its initials, project artwork and CV sections. The sample content stays outside the reusable frame.
- [ ] **Navigation → [WizardStepper](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=868-18010).** Compare [all variants](http://localhost:6006/?path=/story/ui-navigation-wizard-stepper--all-variants) and [mobile error](http://localhost:6006/?path=/story/ui-navigation-wizard-stepper--mobile-error). Show horizontal progress bars, completed, current and upcoming steps, and the error message. Keep this separate from the vertical Steps used in Appearance.

## 6. Discussed only

**Keep the remaining Editors folder and Figma components for now.** These ideas were reviewed, with no moves made in this session.

- SortableList could move to Collections. Keep the [current behavior](http://localhost:6006/?path=/story/ui-editors-sortable-list--ready), including the check for item changes during a drag. Bring back the wider [legacy section-card example](../../packages/ui_old/src/editors/sortable-list/sortable-list.stories.tsx) and compare keyboard, pointer and button reordering.
- PreviewFrame could join Displays. Review generic filters and pickers for Forms or Collections. Build the actual Studio page and section editing flows before deciding how much of the inspector, workspace, draft recovery and publishing UI should be shared.
- Before deleting code, migrate remaining imports. ThemePicker still uses ChoiceTiles. Planning and published section arrangement use SortableList. Legacy consumers still use LayoutPicker, SourcePicker and CatalogPicker.

### Reference frames for the next design pass

[Site creation, page and section flow](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3103-48918) · [Theme styles and portfolio preview](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3869-17696) · [Preview frames](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3869-17698) · [Compact section library](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3801-61284) · [Wide section library](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3801-61278)

## 7. Socials

- [ ] Compare [Expanded comments](http://localhost:6006/?path=/story/ui-socials-comment-comments--expanded) with [Comments](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=714-6527). Use a thin divider between top-level threads only. Replace action text with a thumbs-up and reply arrow. Fill the thumb when liked and keep the count separate.
- [ ] Check the 12 px comfortable gap, 44 px desktop and 20 px compact reply offsets, and 8 px unread dots with a 1 px inner border. Compare [notification preferences](http://localhost:6006/?path=/story/ui-socials-notification-preferences--default) across all ten states.
- [ ] Check playback in Present. The [Socials plan](../../.agents/plans/2026-12-12-ui-socials.md) records the local preview results and outstanding Dev Mode review.

## Final Figma checks

- [ ] Compare light, dark and one alternate theme at desktop and phone widths. Include long labels, hover, keyboard focus, disabled controls and reduced motion.
- [ ] Verify existing instances after any category moves. Check component properties, links and Code Connect mappings before publishing.
- [ ] Record any remaining differences in the [migration register](ui-migration-register.csv). The [manual guide](../testing/manual-testing.md) has the browser checks. Passing stories do not establish Figma parity.
