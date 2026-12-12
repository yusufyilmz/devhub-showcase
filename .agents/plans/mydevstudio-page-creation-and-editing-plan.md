# MyDevStudio · Page creation and editing

**Product and implementation proposal | 8 December 2026**

## Decision

Extend the PageForge builder inside MyDevStudio. Give users three ways into the same editable page draft: **Use a page template**, **Start with a layout**, and **Describe with AI**. Opening an existing page returns directly to the same editor. Keep the title-only shortcut for someone who wants a blank page immediately.

The missing design decision is who controls the relationship between sections. Give the page an ordered list of **layout groups**. A group can stack sections or put them in columns. A column can contain several sections. The section editor continues to own the content inside each one. This lets a single page open with an edge-to-edge film, place a sticky profile beside several work sections, and finish with an ordinary contact section.

I would validate that combination before expanding the section catalog or building the next site creation flow. A free-position canvas would add decisions about coordinates, overlaps and breakpoints to every manual and AI edit. The three reference pages can be expressed with flow, columns, sizing and background controls. The tradeoff is deliberate: the first release covers responsive editorial layouts and leaves arbitrary overlapping art direction for later.

## What already exists

I inspected MyDevStudio main at `9f812fff`, the upstream PageForge AI builder, the current Figma boards and the three public reference sites. Implementation findings below describe checked-in source. I did not exercise a signed-in MyDevStudio draft, save or publish flow.

| Area | Verified today | Work to add |
| --- | --- | --- |
| Starting a page | MyDevStudio can create a titled draft. The site dashboard also offers **Add a page from a template** with a starter page and slug. Starter instantiation assigns fresh IDs. The upstream PageForge AI has a template → content → preview → export wizard. | Bring blank, template and AI page starts into one entry that opens the existing editor. Let each page use sections from multiple templates. |
| Page composition | The generic schema accepts Flow, Split Scroll, Cover and Gallery. Placements carry a section ID, region, visibility, variant, width and surface. The builder supports add, edit, move, duplicate, hide and remove. | Add locally scoped groups, column proportions, pinning and responsive arrangement. The wider portfolio model names Split Sticky and Editorial, but the generic PageForge schema currently accepts four layouts. |
| Rendering and sizing | The builder canvas and public page use `PageForgePageComposition`. Its body has a maximum width, region spacing is fixed in the renderer, and Split Scroll renders a regular two-column grid. The current Cover hero uses a minimum height inside that shell. | Separate the outer background from the inner content width. Introduce authored spacing and viewport height. Give the editor preview its own reliable viewport and scroll surface. |
| Sections and customizers | The generic builder offers five document kinds: Hero, Text, CTA, List and Gallery. List variants cover features, pricing, testimonials and more. The larger portfolio registry, Figma section families, theme customizer and component customizer are separate assets. | Connect supported families through explicit schema, renderer and inspector mappings. Use the existing inspector controls with values scoped to the selected page, group or section. |
| AI and history | AI can propose a new site or a change to one selected section. Manual edits already carry an expected revision and request ID. The draft hook handles retries and conflicts. | Add a page proposal that can add and rearrange sections, introduce a split, or change a background. Preview the changes, apply them as one undoable draft edit, and reuse revision checks. |
| Media | The generic asset pipeline accepts still JPEG, PNG and WebP and emits a PNG rendition. Hero and Gallery support image references. | Add reusable background presentation, then separately add approved motion assets, posters and delivery. A video picker alone cannot deliver this feature. |
| Figma | Site Creation already has Create, Template and AI helper states. Site Editor has Layout, Sections, Editor, editing states and mobile panels. The live **03.00 Structure & Composition** board contains Heading, Rich Text, Accordion, Tabs and Custom Content. | Extend the existing editor frames with group selection, drop targets, a column divider, inherited settings and background states. Keep the section library focused on reusable content. |

**Implementation evidence.** [New page form][form] · [Dashboard template action][sites] · [Generic schema][schema] · [Composition renderer][renderer] · [Draft operations][edits] · [AI proposal service][ai] · [Image renditions][images] · [Upstream PageForge AI][upstream]

**Design evidence.** [Create][fig-create] · [Layout][fig-layout] · [Choose sections][fig-sections] · [Page editor][fig-editor] · [Structure & Composition][fig-structure] · [Theme customizer][fig-customizer]

## The creation and editing journey

| What the user wants | What they do | What opens in the editor |
| --- | --- | --- |
| Use a page as designed | **Use a page template** → preview → **Use this page**. | A populated private draft. Every section, layout choice and background can be edited. |
| Start from a template and make it their own | Choose a template, optionally deselect starting sections, then open it. Select a section to change its variant, replace it, remove it or insert another beside it. | The same page draft. Changing a compatible variant preserves its content. Replacing with an incompatible family previews the affected fields and offers undo. |
| Create a custom page | **Start with a layout** → choose a visual skeleton → select a slot → **Add section**. Single column is the default. | An editable arrangement with named insertion points. Users can insert a blank supported section, a library preset or their own saved section. |
| Use part of a different template | At an insertion point, choose **Browse templates**, preview another page and select the sections to insert. Keep the chosen arrangement only when explicitly selected. | A copied selection with fresh IDs. Inserting a whole arrangement creates sibling groups at the page level. Site navigation, footer and unrelated page metadata stay outside the insertion. |
| Let AI build or revise the page | **Describe with AI** at creation, or **Ask AI** on the open page, group or section. | A proposed outline, desktop/mobile preview and summary of affected content. Accept, revise or dismiss it. The resulting page can immediately be edited manually. |
| Reuse previous work | Duplicate a page, or save a section/group as a personal preset and insert it later. | An independent copy that records its template origin. An explicit shared-section feature with cross-page impact review can follow in the site phase. |

Make **Template** and **Custom** choices available where they have meaning. The user can customize a template at any time. Choosing a custom page also gives access to all compatible template sections. A blank heading, a template gallery and an AI-generated contact section may live side by side.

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

**Background media.** Apply a reusable background to the page or a group. Start with color, gradient and still image. Add a poster-backed video option and accept animated GIF input through a conversion path that produces a controllable motion asset. Include focal point, crop and contrast overlay. Default to the poster under reduced motion and provide a pause control for looping backgrounds. A decorative video stays muted. A film the visitor is meant to watch belongs in a content player. Reuse an approved site asset and verify both motion and poster are available in the published release. [Motion guidance][motion] · [Viewport units][viewport] · [Sticky positioning][sticky]

## Three pages that should prove the design

| Reference | Build it in PageForge | Acceptance condition |
| --- | --- | --- |
| [Magic Portfolio · About][magic] | Choose a two-column group. Place profile details in the left column. Place Introduction, Experience, Studies and Skills in the right column. Pin the profile on wide screens. Add a full-width contact group below. | The profile stays visible while the right column advances, releases before Contact, and returns to normal reading order on a phone. Adding a section to the right requires no new layout or component. |
| [Yunus Yılmaz · Portfolio][yunus] | Start blank. Add a full-screen hero with a motion background, overlay, readable copy and two actions. Follow with selected work in a contained group. | The video fills the outer frame. Copy width and hero height are independent. If video playback fails or motion is reduced, the poster, text and actions remain usable. |
| [M Squared Home][msquared] | Start from the showroom template. Use a full-screen media introduction, then product highlights and collections. Tighten product spacing while leaving the story section comfortable. | Swapping the hero or changing the product gap affects only its selection. The header, hero, product sections and final CTA remain in the expected order at desktop and phone widths. |

The sticky reference is visible on the Magic Portfolio **About** page. On the other two live homepages I observed a muted, cover-fit opening video matching the desktop viewport height. GIF support is a requested authoring scenario, separate from those live observations. The recipes capture composition behavior; matching each site's content integrations is a separate task.

## Page review order

After the [Sections checks](2026-12-12-ui-sections.md), trace one Engineer portfolio through the public page, preview, editor and creation flow. Continue P1B.5–10 with the homepage, [platform pages](https://app.notion.com/p/5cc31f7bdb56828d806b81a055a07fc1?v=43131f7bdb5681cb953f000cb6909bde), [user sites](https://app.notion.com/p/5cc31f7bdb56828d806b81a055a07fc1?v=43131f7bdb5681a0a939000c4a5db396), templates, user apps and final cover and organization checks. Verify template previews and starters before guided creation, then address confirmed editor gaps. Use the [current Figma pages](../../docs/designs/README.md#figma-library) and keep each result on its owning task.

## Implementation plan

| Order | Work | Evidence required to finish |
| --- | --- | --- |
| 1 · Prove the editor interaction | Extend the existing Figma Layout, Sections and Editor frames. Show selecting the page, a group and a section, inserting into a named column, dragging a divider, applying/resetting density, and previewing a phone. Reuse the section outline, inspector groups and preview toolbar. | Someone can go from a blank page to hero → sticky split → contact using visible controls. They can explain which control changes the public design and which only zooms the preview. |
| 2 · Evolve the document and renderer | Add a versioned arrangement to the generic page document. Make `Page → ordered groups → slots → placements` the sole authority for layout order. Keep the existing section records and identities. Implement stack and split groups, the outer/inner width distinction, static backgrounds, responsive fallbacks and heading ownership. | Existing Flow, Split Scroll, Cover and Gallery fixtures retain their appearance and behavior, including gallery-specific presentation. A new fixture combines an edge-to-edge hero, a local sticky split and an ordinary footer-area section. Compare editor, saved preview and public projection. |
| 3 · Connect manual authoring | Unify the existing create and template actions. Add a target-aware insertion picker, group/section inspector, move between slots, keyboard resize and saved appearance overrides. Implement grouped undo/redo. Bridge selected portfolio families to the generic schema when their editors and renderers are ready. | Create the same page from blank and template, mix sections from another template, move a populated group, change density, save, reopen, undo and recover from a stale revision without losing content. |
| 4 · Add page-level AI | Extend the existing proposal contract with a page creation target and current-page edit target. Provide eligible templates, layout types, section variants, asset IDs and stable placement IDs. Produce typed operations and render a proposed next draft before applying. | “Pin the profile left, tighten the work list, leave Contact alone” changes exactly those targets. Reject, accept, undo, stale draft and unavailable media all have defined outcomes. The accepted page remains editable through the same controls. |
| 5 · Finish motion and custom reuse | Extend asset storage, approved renditions, poster generation and release lookups to support backgrounds. Add saved user section/group presets. Integrate custom-section blocks behind a typed contract when the basic composition works. | Reproduce both media heroes with poster fallback and pause. Reinsert a saved custom section into another layout, edit the copy independently, and verify import/export preserves its fields. |
| 6 · Assemble the site | Give the user a page picker, homepage choice, navigation order, shared theme/header/footer and release review. Reuse the existing site and release infrastructure. | Assemble a site from at least two previously edited pages with different layouts. Changing navigation or the site theme preserves page-specific overrides; preview, links and published routes resolve to the intended pages. |

### Data and compatibility decisions

- **Groups and templates.** Store groups with stable IDs, layout settings and ordered slots. Keep placement IDs and section IDs distinct. Each placement appears once, and each placement resolves to one page-owned section. In v2, existing layouts become built-in starting arrangements. Cover and Gallery retain the visual behaviors their v1 renderers provide. Start with a single level of page groups; a custom section owns its internal blocks independently.
- **Legacy support.** Provide a deterministic v1-to-v2 read adapter for ordered regions, including hidden placements and empty Aside. Preserve page, section and placement IDs. Update TypeScript validation, database JSON checks/RPCs, draft edits, template copying, import/export, release projection and the renderer together. Keep the reader for old immutable releases. Roll out writes only after the read and publish paths understand both versions.
- **Scoped actions.** Insert into a named slot and anchor moves to stable placement IDs. Moving between groups keeps content and IDs. Switching column layouts shows where displaced items will land before applying. Copying allocates fresh IDs and remaps internal references. For missing page links or media, show what needs replacing. Respect asset ownership when copying between sites.
- **One edit boundary.** Route inspector changes, keyboard actions, drag gestures, templates and AI through the same validated draft-edit service. Send one atomic edit batch for a user gesture or accepted proposal with its base revision and idempotency key. A repeat request yields one result. A conflicting revision offers a fresh comparison. Publication continues through release review.
- **Theme resolution.** Resolve site defaults → page → group → supported local placement overrides. Store only explicit overrides. Keep tokens scoped to the preview/public page root, independent of Studio's own appearance. Publish or reference the release's resolved theme version so an old release can be reproduced.
- **Page before site setup.** Retain the existing site ownership boundary and first-page draft path. A person can begin with “Create a page” without choosing navigation, a public address or a theme first. Subsequent drafts for the same project belong to that private site. At assembly, select existing page IDs. Bringing in a page from a different site uses an explicit copy with link and asset review.

### First implementation ticket

**Compose a full-width image hero, a sticky two-column body and a normal contact section in one private draft.** Use current Hero, Text/List and CTA kinds. Start from the current Layout and Editor frames. Include the same fixture in Storybook, saved preview and the public projection. Check 320, 390, 768 and 1440 px, 200% browser zoom, a long biography and a rail taller than the viewport. Save and reopen the page, then change Comfortable to Compact and verify an explicit local override survives. This ticket establishes whether the model works before investing in AI or motion delivery.

[form]: https://github.com/yusufyilmz/devhub-showcase/blob/9f812fff458e3c83326944ce87f57fe473a50705/apps/my-dev-studio/views/pageforge/create-page-form.tsx
[sites]: https://github.com/yusufyilmz/devhub-showcase/blob/9f812fff458e3c83326944ce87f57fe473a50705/apps/my-dev-studio/views/pageforge/sites-view.tsx
[schema]: https://github.com/yusufyilmz/devhub-showcase/blob/9f812fff458e3c83326944ce87f57fe473a50705/packages/types/src/page/pageforge/schema.ts
[renderer]: https://github.com/yusufyilmz/devhub-showcase/blob/9f812fff458e3c83326944ce87f57fe473a50705/packages/ui/src/pageforge/page-composition/page-composition.tsx
[edits]: https://github.com/yusufyilmz/devhub-showcase/blob/9f812fff458e3c83326944ce87f57fe473a50705/packages/lib/src/services/pageforge/page-edits.ts
[ai]: https://github.com/yusufyilmz/devhub-showcase/blob/9f812fff458e3c83326944ce87f57fe473a50705/apps/my-dev-studio/services/pageforge/assistant.ts
[images]: https://github.com/yusufyilmz/devhub-showcase/blob/9f812fff458e3c83326944ce87f57fe473a50705/apps/my-dev-studio/services/pageforge/image-rendition.ts
[upstream]: https://github.com/yusufyilmz/pageforge-ai/blob/82ee192f7b9125bf42b899fb3e356c2be4983eb2/src/components/page-builder/PageBuilderInterface.tsx
[fig-create]: https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=545-16994
[fig-layout]: https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=549-22645
[fig-sections]: https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=552-17253
[fig-editor]: https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=555-17571
[fig-structure]: https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-843
[fig-customizer]: https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-11567
[magic]: https://magic-portfolio-demo.vercel.app/about
[yunus]: https://yunusyilmaz-portfolio.vercel.app/
[msquared]: https://msquared-home.vercel.app/
[motion]: https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html
[viewport]: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/length
[sticky]: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position
