# MyStudio · Page creation and editing

**Status:** Design reference from 8 December 2026, not a task list. Trimmed on 24 December 2026; the full proposal is in git. For current work use the [builder plan](2026-12-24-easy-builder-and-ai.md).

**Decision that still holds:** a page is an ordered list of layout groups. A group stacks sections or puts them in columns, and a column can hold several sections. The section editor owns the content inside each section. There is no free-position canvas.

## What the editor can select

Use the [Editors plan](2026-12-12-ui-editors.md) for shared controls, appearance inheritance and layout confirmation.

| Selection | Controls it owns | Example |
| --- | --- | --- |
| Page | Title and SEO, default spacing, content width, canvas background and initial arrangement. | Give the whole page comfortable spacing and a sand background. |
| Layout group | Stack or columns, gap, width of the background, minimum height, background override, and space inside the group. | Make the opening group full width and at least one screen tall. |
| Column | Width ratio, vertical alignment, sticky behavior and its position when columns stack. | Give the profile one third of the width and pin it while the project list scrolls. |
| Section placement | Position, visibility, section variant, local surface, content width and supported spacing overrides. | Keep an FAQ in a narrow reading column inside a wide group. |
| Section content | Fields for that family. A future custom section can expose a bounded set of editable blocks such as heading, rich text, image and button. | Edit a project title or gallery caption without changing the page layout. |
| Editor view | Canvas zoom, fit to screen, preview dimensions, selection and open panels. | Zoom from 100% to 75% to see more of the page. Saving that view does not resize the published page. |

**Spacing.** A parent controls the gap between siblings. A group controls padding between its edge and its contents. A section controls spacing between its own heading, body and cards. Offer a small token scale and **Inherit / Reset** at each applicable scope. Show the effective value and its origin, such as “Comfortable · from page”. An explicitly tight project list stays tight after a page-level density change.

**Resizing.** Give the user a divider between columns, with equivalent keyboard controls and a ratio selector. Start with one-third/two-thirds, equal and two-thirds/one-third. Give drag handles over section edges labels that say what will change, such as **Content width** or **Vertical padding**. Persist the selected ratio or spacing token. Canvas zoom and browser zoom remain independent. Apply a smaller typography preset only when the user explicitly changes type scale.

**Viewport and backgrounds.** Separate **Background width** (contained or edge to edge), **Content width** (reading, standard or wide) and **Minimum height** (content, half screen or full screen). Full screen should grow when copy needs more height. Use a full-width outer wrapper and a centered inner wrapper. Define whether a header occupies its own space or overlays a hero, where the one public page heading renders, and how sticky offsets account for the header. A media hero can supply the page heading without displaying the same title twice.

**Responsive behavior.** Start mobile-first with one canonical reading order. Show the effective order when a split collapses. Offer a small set of explicit narrow-screen overrides with a reset. Keep keyboard and screen-reader order aligned with the visual flow. Use one normal document scroll by default. A pinned column releases at its group boundary and falls back to flow on narrow screens or when it is taller than the available viewport. Use an isolated preview viewport, or an equivalent measured preview implementation, so screen-height sections respond to the simulated phone and sticky content scrolls inside the preview.

**Background media.** Apply a reusable background to the page or a group. Start with color, gradient and still image. Add a poster-backed video option and accept animated GIF input through a conversion path that produces a controllable motion asset. Include focal point, crop and contrast overlay. Default to the poster under reduced motion and provide a pause control for looping backgrounds. A decorative video stays muted. A film the visitor is meant to watch belongs in a content player. Reuse an approved site asset and verify both motion and poster are available in the published release.
 <!-- [Motion guidance][motion] · [Viewport units][viewport] · [Sticky positioning][sticky] -->

## Three pages that should prove the design

<!-- | Reference | Build it in PageForge | Acceptance condition |
| --- | --- | --- |
| [Magic Portfolio · About][magic] | Choose a two-column group. Place profile details in the left column. Place Introduction, Experience, Studies and Skills in the right column. Pin the profile on wide screens. Add a full-width contact group below. | The profile stays visible while the right column advances, releases before Contact, and returns to normal reading order on a phone. Adding a section to the right requires no new layout or component. |
| [Yunus Yılmaz · Portfolio][yunus] | Start blank. Add a full-screen hero with a motion background, overlay, readable copy and two actions. Follow with selected work in a contained group. | The video fills the outer frame. Copy width and hero height are independent. If video playback fails or motion is reduced, the poster, text and actions remain usable. |
| [M Squared Home][msquared] | Start from the showroom template. Use a full-screen media introduction, then product highlights and collections. Tighten product spacing while leaving the story section comfortable. | Swapping the hero or changing the product gap affects only its selection. The header, hero, product sections and final CTA remain in the expected order at desktop and phone widths. | -->

The sticky reference is visible on the Magic Portfolio **About** page. On the other two live homepages I observed a muted, cover-fit opening video matching the desktop viewport height. GIF support is a requested authoring scenario, separate from those live observations. The recipes capture composition behavior; matching each site's content integrations is a separate task.

## Page review order

After the [Sections checks](2026-12-12-ui-sections.md), trace one Engineer portfolio through the public page, preview, editor and creation flow. Continue P1B.5–10 with the homepage, [platform pages](https://app.notion.com/p/5cc31f7bdb56828d806b81a055a07fc1?v=43131f7bdb5681cb953f000cb6909bde), [user sites](https://app.notion.com/p/5cc31f7bdb56828d806b81a055a07fc1?v=43131f7bdb5681a0a939000c4a5db396), templates, user apps and final cover and organization checks. Verify template previews and starters before guided creation, then address confirmed editor gaps. Use the [current Figma pages](../../DESIGN.md#figma-library) and keep each result on its owning task.

## Data and compatibility decisions

- **Groups and templates.** Store groups with stable IDs, layout settings and ordered slots. Keep placement IDs and section IDs distinct. Each placement appears once, and each placement resolves to one page-owned section. In v2, existing layouts become built-in starting arrangements. Cover and Gallery retain the visual behaviors their v1 renderers provide. Start with a single level of page groups; a custom section owns its internal blocks independently.
- **Legacy support.** Provide a deterministic v1-to-v2 read adapter for ordered regions, including hidden placements and empty Aside. Preserve page, section and placement IDs. Update TypeScript validation, database JSON checks/RPCs, draft edits, template copying, import/export, release projection and the renderer together. Keep the reader for old immutable releases. Roll out writes only after the read and publish paths understand both versions.
- **Scoped actions.** Insert into a named slot and anchor moves to stable placement IDs. Moving between groups keeps content and IDs. Switching column layouts shows where displaced items will land before applying. Copying allocates fresh IDs and remaps internal references. For missing page links or media, show what needs replacing. Respect asset ownership when copying between sites.
- **One edit boundary.** Route inspector changes, keyboard actions, drag gestures, templates and AI through the same validated draft-edit service. Send one atomic edit batch for a user gesture or accepted proposal with its base revision and idempotency key. A repeat request yields one result. A conflicting revision offers a fresh comparison. Publication continues through release review.
- **Theme resolution.** Resolve site defaults → page → group → supported local placement overrides. Store only explicit overrides. Keep tokens scoped to the preview/public page root, independent of Studio's own appearance. Publish or reference the release's resolved theme version so an old release can be reproduced.
- **Page before site setup.** Retain the existing site ownership boundary and first-page draft path. A person can begin with “Create a page” without choosing navigation, a public address or a theme first. Subsequent drafts for the same project belong to that private site. At assembly, select existing page IDs. Bringing in a page from a different site uses an explicit copy with link and asset review.
