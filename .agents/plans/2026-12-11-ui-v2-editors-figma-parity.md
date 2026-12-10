# UI v2 editors: Figma parity

Status: in progress (December 11, 2026). Figma file `KAr3jKpPrQdfRX4tJ2lR1O`. Gap evidence: [visual review notes](2026-12-10-ui-v2-visual-review-notes.md#editors-review-december-11-2026).

Rules: semantic tokens, existing UI v2 components, `shadow-lg` maximum, a story per state, story tests with accessibility checks.

## Done

- [x] E0 Tile bug: an unstyled `StudioButton` renders its children directly, so the appearance tiles have height again. Unit test added.
- [x] E1 `PalettePicker`: card, chips by default, selected ring, `Swatches` story.
- [x] E2 `ThemePicker`: card, two columns of tiles with a preview beside the label, corner check badge.
- [x] E3 `LookPicker`: round swatches with a white check, Mono is black.
- [x] E4 `LayoutPicker`: four columns (two when compact), window thumbnails with a description and check, the move notice and actions inside the card.
- [x] E5 `CustomizerField`: the stories use the `Select` ("System", "Page default").
- [x] E6 `CustomizerGroup`: real choice tiles for each group, using the new `section` prop on `ControlledAppearanceOptions`.
- [x] Shared `ChoiceTiles`: `orientation` (stacked or row), check badge, description, labelled names.

## To do

| ID | Editor | Figma node | What to change |
| --- | --- | --- | --- |
| E7 | ComponentCustomizer | 1336:12322 | Colour-mode toggle, live preview, swatches, select and checkbox rows. |
| E8 | AppearanceDialog | 1535:7142 | Add an open-state story with the full dialog (light and dark). |
| E9 | PublishVisibilityRow | 863:17203 | Status pill (Live, Link only, Private, Changes) and "Homepage · Published" meta line. |
| E10 | EditorTreeItem | 863:16828 | Compact rows with a drag handle, eye toggle and Hidden/Locked pills. |
| E11 | SortableList | 1336:27629 | "Section outline" header; rows with handle, icon tile, subtitle and eye toggle. |
| E12 | SearchFilterToolbar | 868:18268 | Compact sizing, result count with sort, Clear button. |
| E13 | InlineEditor | 1344:2852 | Labelled card, "Edit text" action, edit mode with Apply and Cancel. |
| E14 | InspectorPanel | 1344:2880 | Textarea, button-label field, Cover/Split/Flow toggle, "Show section" switch, read-only and empty states. |
| E15 | MediaPicker | 1336:27495 | Thumbnails, alt and caption fields, "Choose from site images", empty and error states. |
| E16 | PreviewFrame | 864:17254 | Real page preview inside the frame; desktop and phone stories. |
| E17 | CatalogPicker | 1355:5501 | Count, category list and rich preview. |
| E18 | EditorWorkspace | 1344:3205 | Full tree, preview and inspector, built from E10, E14 and E16. |
| E19 | DraftItemPicker | 1533:6400 | Done: the outer card is already in the code. |

DraftRecovery, WizardStepper and ThemeCustomizer already match.

## Order

1. E7, E8: finish the customizer step.
2. E9–E12: rows and lists (E10 before E11).
3. E13–E16: editing panels.
4. E17–E19: E18 last, since it reuses E10, E14 and E16.
5. Check: Biome, `tsc` for ui-v2, story tests for `packages/ui-v2/src/editors`, a screenshot sheet against the Figma crops, then tick each row here.

## Open

- Nothing committed.
- Not yet re-shot after E6. `ComponentCustomizer` and `ThemeCustomizer` stories passed after E1–E5.
