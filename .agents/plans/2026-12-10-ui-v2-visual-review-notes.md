# UI v2 visual review notes

Companion to [visual effects parity](2026-12-10-ui-v2-visual-effects-parity.md).

**Status (December 10, 2026, late):** the items below are implemented in the working tree, including the Footer story (Studio and Portfolio footers with link columns, theme and language controls), the static Progress hatching and the Figma shadow updates. Not committed; the last checks were not re-run.

Read-only review on December 10, 2026 at `main` `eb08ac90`; the review itself changed no code. Figma file `KAr3jKpPrQdfRX4tJ2lR1O`; Storybook from the Chromatic build at `https://6b1adf613a1c4c47bd8b4088-yvvyxcexnq.chromatic.com/`, default theme, Light only.

## Shadow scale is not the problem

`packages/theme/src/tokens/tailwind.css` defines `shadow-xs` (0 0.5 1, 5%), `shadow-sm` (0 1 2, 5%), `shadow-md` (0 2 4, 8%), `shadow-lg` (0 5 10, 12%) and `shadow-xl`, all scaled by `--shadow-level`. They match Figma's `shadow/xs`–`shadow/lg` styles. Every size mismatch comes from which class a component uses.

## Size mismatches (plan section B): proposed decisions

Rule: **floating layers follow Figma, in-page surfaces keep the softer code value** (soft surfaces beat heavy shadows; nothing above `lg`).

| Decision | Components | Change |
| --- | --- | --- |
| Figma wins: menus | LanguageSelector, NavProjects, NavUser, TeamSwitcher | All inherit `shadow-lg` from `overlays/dropdown-menu`. Figma uses `md` for these menus (the Figma DropdownMenu master uses a custom 4/6/9% between md and lg). Set `DropdownMenuContent` to `shadow-md` once, which fixes all four. |
| Figma wins: floating cards | AgentCompanion, AgentNotice, FeatureGuide | `shadow-xs` → `shadow-md`. |
| Figma wins: panels and toasts | Messages, Notifications (via ActivityPanel `shadow-sm`), Toast (`shadow-lg`) | → `shadow-md`. |
| Code wins: in-page | ChatWindow, ChatInput, AssistantProposal, AccordionCollection, ContentCarousel, FolderStack, FolderStackItem, IFramePreview, ItemCollections, ItemMedia, NumberedDisclosureItem, VideoPlayer, Comments, Feedback | Keep; update Figma or add allowlist entries. |
| Code wins | Lightbox | Figma `shadow/xl` breaks the `lg` maximum. Keep `lg` and change Figma. |

## The five manual checks (plan section C)

| Component | Result |
| --- | --- |
| Card spotlight | Done: code uses a `radial-gradient` spotlight and `backdrop-blur-xl` in place of Figma's shader. |
| Lightbox | Keep `shadow-lg` (see above). |
| AIComposer | Code `shadow-xs` vs Figma `sm`; in-page input, so code wins. Motion comes through imports. |
| WorkMedia | Has `shadow-sm`; Figma also uses `xs` on inner media. Minor. |
| AISuggestionCard | **Real gap:** no own shadow or hover motion. Add `shadow-xs`, `shadow-md` on hover, and a 150 ms transition. |

## Screenshot comparison finds more than effects

Four components were compared screenshot to screenshot. Each one has differences the class check cannot see:

| Component | Figma | Storybook (code) |
| --- | --- | --- |
| Alert (`232:3899`) | Icon in a tinted info/danger tile with a coloured icon; soft xs shadow | Icon in a grey tile, dark icon, no shadow |
| Tag (`244:5498`) | Every variant has a 1px border in its colour plus a tinted fill; neutral has a light border | `border-transparent` on all variants, so no border; the gradient flag is really this tint |
| Gallery (`2572:3295`) | Each item is a white card: image, caption bar with index and an arrow button, `shadow/lg` | Grey placeholder boxes with the caption under the box; no card, no shadow, no arrow, no images in the story |
| ChatBubble (`995:20923`) | Bubble hugs its text; white with a border (incoming), solid primary (outgoing), muted (note) | Default story stretches to full width with a grey fill. The live v1 bubble also has glow, blur and gradient |

So the effect audit is a floor, not the full list. Every category fix should end with a side-by-side screenshot check (Figma master, Storybook story, live site), in Light, Dark and one alternate brand, and the stories should use real preview content (images, not grey boxes).

## Full screenshot pass (December 10, 2026)

183 components outside Navigation and Icons were compared on 41 side-by-side sheets: the Figma master (cropped from section renders) against the default story in the local Storybook (`localhost:6006`, `brand:platform`, Light, 2x). Spinner has no story. The scripts and sheets live in the session scratchpad only; Step 1 of the parity plan should turn them into a repo script.

**Limits:** only Light and only the default story were compared. Overlays whose default story is closed (Dialog, Lightbox, Popover, Menubar, HoverCard, ContextMenu, DropdownMenu, Tooltip, AnimatedTooltip, Messages, Notifications) show only their trigger, so their open state was not compared. Some crops cut text at the edge. That is a crop artefact (StatusIndicator was checked and is fine), not a component bug.

### Process findings (affect every component)

1. **Storybook's default brand is not Figma's.** `apps/storybook-app/.storybook/preview.tsx` sets `initialGlobals.brand: "white"` (black primary). Figma masters use the platform brand (teal). So Chromatic baselines and every default story render in a brand that Figma never shows. **Decided December 10, 2026:** the default is now `platform` (`initialGlobals.brand` in `preview.tsx` and the fallback in `theme-preview.tsx`, covered by `theme-preview.test.tsx`). The next Chromatic build changes every baseline once; accept it as the brand switch, not as component changes.
2. **Media stories have no images.** Gallery, GalleryItem, ContentCarousel, Carousel, MediaFigure, VideoPlayer (black, no poster) and Cover (initials, no photo) use grey boxes or text. Figma uses illustrated previews (Atlas, Orbit, Signal). Add fixture artwork to these stories so reviews and Chromatic show the real look.
3. **Open-state stories are missing for overlays.** Add an open story (or `play` that opens it) for each overlay listed above so visual tests cover the panel, not only the trigger.

### Bugs

| Component | Problem | Evidence |
| --- | --- | --- |
| WorkMedia (and ItemMedia, which uses it) | `imageUrlPattern` (only `https://`, `http://` or a root-relative path) rejects the story's `data:` image, and the component then renders an empty `div` with no "media unavailable" fallback. The default story is blank. | `ui-v2-displays-workmedia--cover` renders `<div data-slot="work-media"></div>` |
| CTABlock | Heading and text are centred but the button is left-aligned. | `ui-v2-actions-ctablock--default` |
| PageHeading | Default story breadcrumb is Turkish ("Çalışma alanı / …") under an English title. | `ui-v2-typography-pageheading--default` |

### Visual gaps by category (code vs Figma)

| Category | Component | Gap |
| --- | --- | --- |
| Actions | ToggleGroup | Code adds an underline under the selected item; Figma has none. |
| Cards | HoverOverlayCard | Scrim is light grey; Figma uses a strong dark gradient so caption text reads on the image. |
| Cards | CardTools | Icons sit in a tinted box; Figma shows a plain icon row. |
| Cards | CardContent (stacked) | Code puts media first and the author at the bottom; Figma's stacked variant has no media and the author on top. |
| Cards | MetricCard | Stretches full width; Figma is a compact fixed-width card. |
| Chat | ChatBubble, ChatMessageBubble | Stretch full width; Figma bubbles hug their text. |
| Chat | AgentNotice | Action is an outlined button; Figma uses an underlined text link. |
| Displays | DataTable, DataTableRow | Code is a plain three-column table. Figma has checkboxes, drag handles, status and type pills with icons, a row menu, tabs, "Customise columns" and pagination. Largest gap found. |
| Displays | FolderStack, FolderStackItem | No folder icon tiles or active accent bar. |
| Displays | ItemContent | Title not in primary colour; no bullet list or "Open original" link. |
| Displays | NumberedDisclosureItem | Flat white row; Figma is a bordered card with a shadow and a filled chevron button. |
| Displays | LocationMap | Tall, narrow layout and the "View on OpenStreetMap" link is clipped; Figma puts the map tile above a "View map" link. |
| Feedback | Alert | Grey icon tile; Figma tints it per variant (info, danger). |
| Feedback | Tag, Chip | No coloured border or tint per variant. |
| Feedback | Banner | No icon and no variant border; plain muted bar. |
| Feedback | EmptyState | Default story has no icon tile or action button; Figma has both. |
| Forms | Form | Button is right-aligned; Figma left-aligns it. |
| Forms | Calendar | Shows days from neighbouring months and two-letter weekdays; Figma hides outside days and uses one letter. |
| Layout | Footer | Default story is a single text row; Figma has the logo, link columns, theme and language switches. |
| Layout | Resizable | Navigation pane has no tinted background and its label is cut off by the handle. |
| Layout | PreviewToolbar | Selected segment has no underline indicator. |
| Planning | SchedulingActivityRow, SchedulingAgendaEntry | No icon tile and no trailing chevron. |
| Socials | CommentItem | Default story has no like/reply row. |

Matched closely (no action): Buttons, IconButton, ScrollButton, Toggle, SelectionActionBar, Card variants, CardGroup, CatalogItemCard, most of Chat (AISuggestionCard, ChatStarter(s), ChatComposer, AIComposer, AssistantProposal, ChatTyping, ChatNote), all Forms controls (Input, Select, Checkbox, Radio, Switch, Slider, Textarea, FileUpload, InputOTP, TextField, ProductOption), Progress, Skeleton, Toast, Feedback, Avatar, Badge, Sheet, Drawer, AlertDialog, Command, SegmentedControl, Accordion, Collapsible, EventCalendar, Agenda, AvailabilitySchedule, DailySchedule, Board and Trello cards, CommentComposer, CommentReactions, ActivityItem, Typography.

## Suggested additions to the fix plan

- Add to P1.3 (Feedback): Tag coloured borders per variant; Alert tinted icon tile.
- Add to P1.4 (Chat): ChatBubble hug width and variant fills; AISuggestionCard shadow and hover.
- Add to P1.5 (Displays): Gallery item card frame (caption bar, arrow button, `shadow-lg`) and real images in stories.
- Add to P1.7: apply the section B decisions above (one `DropdownMenuContent` change covers four menus).
- New task: screenshot pass over every remaining category before closing it.
- New task, first: decide the Storybook default brand (`white` vs `platform`) before any Chromatic baseline is accepted for the fixes.
- New task: fix the WorkMedia `data:` image bug and add a "media unavailable" fallback when no valid media is given.
- New task: add fixture artwork to media stories and open-state stories for overlays.
- Add to P1.5 (Displays): DataTable toolbar, row controls and pills; FolderStack icons; ItemContent; NumberedDisclosureItem card; LocationMap layout.

## Editors review (December 11, 2026)

`packages/ui-v2/src/editors` (22 components, new and untracked, written between 23:42 and 23:57 on December 10) compared with the Figma masters on four editor sections (`2079:879`–`2079:882`) and the local Storybook (`brand:platform`, Light).

**Code health:** no type errors, Biome clean, every folder has an index and a package export, colours come from tokens. All 78 editor stories pass their tests with no accessibility violations. **No editor has a unit test.**

### Bug

| Component | Problem | Evidence |
| --- | --- | --- |
| ThemeCustomizer (and every `ControlledAppearanceOptions` tile) | Palette swatches are 0 px tall, so palette tiles show only their name; theme tiles' "Aa" spills past the tile edges. Root cause: `AppearanceOptions` uses an `unstyled` StudioButton as the grid tile, and UI v2's StudioButton wraps all children in an `inline-flex` span, so the sample and label are not grid items. The live `@shared/ui` button renders them directly. | `ui-v2-editors-themecustomizer--independent-scopes`: `.appearance-sample[data-kind=brand]` computes `height: 0px` |

Fix in one place: render an `unstyled` StudioButton's children without the wrapper (or with a `display: contents` wrapper), or use a plain `<button>` in `AppearanceOptions`.

### Gaps against Figma

| Component | Figma | Code |
| --- | --- | --- |
| AppearanceDialog | Open dialog: colour mode, theme and palette tiles, reset | Both stories show only the closed "Open appearance" button; add an open story |
| CatalogPicker | Section count ("48 sections"), category list, rich preview with section cards | Search, three list rows and a one-line preview |
| ComponentCustomizer | Colour-mode toggle, live preview, colour swatches, select and checkbox | Text input and switch only |
| CustomizerField | Select ("System", "Page default") | Plain text input |
| CustomizerGroup | Groups of choice tiles (colour mode, theme, palette, size, surface, motion) | Summary cards with "Page default" |
| EditorWorkspace | Tree with drag handles, preview, inspector with fields | Skeleton: one tree row, one-line preview, one field |
| InspectorPanel | Headline textarea, button label, Cover/Split/Flow layout toggle, Show section switch, read-only and empty states | One input and an Apply button |
| InlineEditor | Labelled card with "Edit text", edit mode with input and Apply/Cancel | One line with "Edit" |
| MediaPicker | Image thumbnails with alt text and caption fields, "Choose from site images", empty and warning states | Upload/Browse buttons and two name chips |
| PalettePicker | Pill chips (swatch + name) grouped as brand palette, companion colour, accent preference, preview accent | One row of large circles; labels collide ("BurgundGraphite") |
| PreviewFrame | Browser frame with a real site preview, desktop and phone | Text-only preview |
| PublishVisibilityRow | Status pill (Live, Link only, Private, Changes) and "Homepage · Published" | Title and two switches only |
| EditorTreeItem | Compact row: drag handle, eye toggle, Hidden/Locked pills | Taller rows, no handle except while dragging, no eye toggle or pills |
| SortableList | "Section outline" header, rows with handle, icon tile, subtitle, eye toggle | Numbered rows with arrows and a long instruction paragraph |
| SearchFilterToolbar | Compact; result count and sort ("24 results · Sorted by relevance"), Clear | Large controls, no count or Clear |
| ThemePicker | Two columns of horizontal tiles (Aa badge + name), check badge | Three columns of stacked tiles with an extra "Page default" |
| LookPicker | Small swatches with a check ring | Very large swatches and a heavy outline |
| LayoutPicker | Layout thumbnails with name, description and check; move-confirm panel | Abstract bars, no description or check |

Close to Figma: DraftItemPicker (missing only the outer card), DraftRecovery, WizardStepper.
