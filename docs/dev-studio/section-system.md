# Section system

The section system includes a shared registry, reusable views, validated display settings, custom sections and a private template library. Existing documents retain their layout defaults. Section configuration lives in the profile document; saved templates use their own table and migration. See [features](../features.md) for the product overview.

## Architecture decision

Keep MyDevStudio as the application and adapt useful PageForge building blocks incrementally. The PageForge source review covered its PageBuilder, ContentBlock and ContentSection types, SectionSettings, explicit and automatic registries, UniversalPage/UniversalSections, custom section factory and representative section components.

PageForge provides useful composition and settings concepts, but has overlapping rendering paths, inconsistent section names between registries and types, and a Once UI styling dependency. The current app already has portfolio ownership, managed profiles, CV generation, language/theme preferences and browser coverage. Moving those flows into PageForge would expand the migration substantially.

This foundation introduces the composition concepts without copying PageForge implementations or adding its UI/runtime dependencies.

## Shared model and boundaries

The registry and JSON model live in @shared/config. The shared validator is exported from @shared/lib/section. The portfolio app composes the renderer dispatcher; reusable views live in @shared/ui and section renderer/editor pairs live in @shared/ui_old/sections. Shared content does not import React, Next.js, authentication or database clients.

A normalized section contains:

- id: stable section identity used for ordering.
- kind: semantic purpose, such as experience or projects.
- renderer: an explicit identifier for an existing presentation.
- source: a typed reference to the canonical profile field.
- settings: the normalized visibility setting, derived from the saved visibility preference.

For example, the experience section defaults to the timeline renderer in Engineer and reads the experiences profile field. Its content is not copied into a second document. The schema rejects an experience renderer assigned to About, a mismatched source, unknown kinds, unregistered renderers and extra settings.

## Existing defaults

| Section    | Profile source | Engineer           | Designer        | Consultant / Minimal |
| ---------- | -------------- | ------------------ | --------------- | -------------------- |
| About      | about          | about-card         | prose           | prose                |
| Experience | experiences    | timeline           | experience-list | experience-list      |
| Projects   | projects       | project-cards      | project-gallery | project-list         |
| Skills     | skills         | skill-groups       | skill-list      | skill-list           |
| Education  | education      | education-timeline | education-list  | education-list       |
| Languages  | languages      | language-list      | language-list   | language-list        |

Layout default retains the existing implementation. Explicit selections use the shared content adapter and renderer views across all four layouts.

## Compatibility and rendering

getPortfolioSections derives independent section instances from the saved portfolio type and sectionOrder. Earlier profiles without a type use Engineer defaults. Designer keeps work first; the other layouts keep About first. Explicit saved order takes precedence. The adapter never changes the saved profile or persists normalized instances.

RegisteredSections selects the explicit server-rendered implementation by renderer identifier and retains stable Fragment keys. It adds no DOM wrappers, so existing styling, anchors and layout selectors stay intact. Missing implementations fail visibly during development/testing instead of silently dropping content. The original section components retain their empty-state rules and About summary fallback.

Public project filtering stays in the existing server rendering/resource adapters. The registry contains only static presentation metadata and field references, not personal content. Header/introduction, contact, testimonials, chat and footer retain their current placement. CV generation continues to read the canonical profile through the existing renderer.

## Further references

See [the source migration map](../reference/pageforge-section-migration.md) for all supported families and integration boundaries, and [private templates](section-templates.md) for library and import/export contracts.

## Shared view primitives

The section-views entrypoint in @shared/ui provides SectionGrid (cards or gallery), SectionAccordion, SectionTabs and SectionCarousel. Each takes a label and stable, uniquely identified items with a title and React content. The existing @shared/ui timeline and cards remain available; they are not duplicated.

Tabs support arrow keys, Home and End. Accordions use native details/summary. Carousels use scroll snap, swipe and manual controls without autoplay; arrow movement respects reduced motion and accepts localized control labels. These primitives contain no authentication, fetching or portfolio data access. Callers must supply only authorized content.

## Saved section settings

The Section display editor saves optional sectionSettings in the existing profile JSON document. Each built-in section accepts a compatible renderer, visible flag and optional itemIds. The save and import validator rejects unknown keys, incompatible renderers, duplicate item IDs and arbitrary executable settings. Sources remain fixed to the canonical profile fields.

Omitting renderer uses the layout default. Omitting itemIds includes all items, including future additions; an empty array includes none. Project, experience, education and language selections use stable record IDs. Skills use the existing group names, so renaming a selected group requires selecting its new name. About uses its authored paragraphs and summary fallback rather than selectable paragraph indexes. Deleted IDs are ignored and never substituted for other content.

ConfiguredSection adapts profile content to shared cards, gallery, carousel, accordion, tabs, timeline or list views. Headings and dates use the portfolio language. Private projects stay excluded even if their IDs appear in a selection. Empty sections are omitted. Hidden sections are omitted from the section dispatcher and their navigation links.

The editor provides a current-draft preview for explicitly selected views, per-section reset and the existing save/discard controls. Settings use the normal revision-checked save/read path for owned and managed portfolios. PDF rendering reads the complete canonical profile and keeps its own inclusion settings. No production data is modified by this change.

## Reordering and defaults

The Section order editor supports pointer/touch dragging, move buttons and handle keyboard shortcuts: Arrow Up, Arrow Down, Home and End. Escape cancels a drag. A reorder stays in the draft until Save changes succeeds.

An explicit order applies across all four portfolio layouts. The introduction, contact area, footer and original testimonials retain fixed positions; empty sections are skipped. Reset removes the override: Designer defaults to projects first, other layouts to About. Changing layout preserves an explicit order until reset. PDF order remains controlled by its own format.

The reusable SortableList and moveItem exports in @shared/ui/sortable-list accept uniquely identified items and delegate persistence to the caller. They contain no portfolio/auth logic and announce position changes accessibly.

## Custom sections

The Custom sections editor creates named portfolio sections with list as the default view. Cards, accordion, tabs and carousel reuse @shared/ui. Each section has visibility and an ordered collection of titled plain-text items with optional HTTP or HTTPS links. HTML and executable component configuration are not accepted. Text is escaped by React; draft previews also omit unsafe links.

Custom section IDs use a custom- prefix and a UUID. Item IDs are UUIDs. Duplicating creates independent section and item IDs while retaining content and display choices. Removing a section also removes its ordering reference. Normal save, discard, revision checks, portfolio ownership and managed editing apply.

A new optional sectionSequence lists built-in and custom IDs together. The validator requires every existing section exactly once and rejects unknown, missing or duplicate references. The existing sectionOrder field keeps its six-section contract, so old documents and imports retain their defaults. Without a mixed sequence, built-in sections use their existing order and custom sections follow in creation order. Reset restores that ordering.

The existing accessible drag handles, keyboard shortcuts and move buttons now order all sections together. Empty and hidden custom sections are omitted publicly. Section names are authored content and stay as entered when the portfolio language changes. Custom sections are portfolio-only; PDF content retains its established document layout and inclusion settings.

Limits are 60 custom sections, 30 items per section, 160 characters per section name, 200 per item title and 6000 per item body. Validation and storage use the existing profile document; no migration, dependency or production data edit is needed.

## Compositions, hero and social work

See [the feature overview](../features.md) and [repository guidance](../../AGENTS.md). sectionCompositions defines authorable starters for services, testimonials, FAQs, statistics, calls to action and curated social work. A starter chooses a title and default view without inventing content. All use the same custom section IDs, collections, visibility, previews, mixed order and profile save boundaries. Earlier sections without composition remain generic custom sections.

YouTube, Instagram and Pinterest sections require public work URLs matching the selected provider. getSocialWork checks exact HTTPS hosts and supported video/post/pin paths. Optional image URLs and captions provide visual work cards. YouTube player URLs are constructed from validated video IDs and use youtube-nocookie.com. WorkMedia mounts the iframe only on a visitor's load action and supports unloading; there are no automatic thumbnails, third-party scripts or server-side social fetches. Instagram and Pinterest cards link to their originals. Automatic feeds and native Instagram/Pinterest embeds are separate future integrations.

The optional profile.hero stores image/video URL, poster, position and overlay. HeroSurface wraps existing introductory content only when configured, preserving existing markup otherwise. Video is muted and looping, offers play/pause, pauses under reduced motion and falls back to the optional poster when not playing. Public controls use the portfolio language. Appearance contains the editor and preview. Uploaded media storage and automatic transcoding are not part of this step; authors provide direct media URLs.

References for YouTube behavior: [official embed guidance](https://support.google.com/youtube/answer/171780), [player parameters](https://developers.google.com/youtube/player_parameters). No PageForge or original portfolio implementation code/assets are copied by this feature.

## Complete library and templates

All 42 PageForge section families now have explicit renderer/editor folders in @shared/ui_old/sections, alongside native custom/services/social sections. New sectionType and compatible options/source fields extend custom sections without changing earlier instances. The source mapping and integration boundaries are listed in [the PageForge migration map](../reference/pageforge-section-migration.md).

Templates are versioned JSON and are saved separately to an account-private library with owner RLS and optimistic revisions. Export defaults to configuration only. Native and compatible PageForge imports are reviewed before applying fresh section/item IDs to a draft; identity, sharing and CV content remain independent. Profile-source bindings are resolved from the current canonical document and public project filtering applies independently of the built-in project section selection.

## Component reuse and stories

Homepage sections live in `packages/ui_old/src/sections/home-section`. App features import them through `@shared/ui_old/sections`; the old containers entry point is removed. The existing published section schema and registry are unchanged.

The homepage catalog derives its 47 names from `authorableSectionTypes`, with a labelled search field, category filters, result count and empty state. Each card includes a short search-indexed description and a CSS-only illustrative miniature for its section view; previews are noninteractive, contain no personal data or remote media, and the first three rows remain visible until expanded. It uses the shared Input, Label, Badge, Button and Card controls. Shared section grids, native accordions, carousels and masonry views use Card surfaces; tab and carousel actions use Button. Native details behavior and existing tab keyboard behavior are preserved.

Each registered authorable section has colocated Default, Compact and Empty stories. Shared UI stories cover the controls and compositions independently. Use the Storybook brand and mode toolbar to review semantic controls. Homepage and section stories use a scoped portfolio palette; they do not load portfolio global CSS into primitive stories.

## PageForge list sections

PageForge site sections have five kinds: `hero`, `text`, `cta`, `list` and `gallery`. A list holds up to 24 items. Each item has a title plus optional body, meta, HTTPS URL, icon (from `pageForgeListIcons`) and highlight. The placement variant selects the renderer: `features`, `pricing`, `testimonials`, `stats`, `faq`, `links`, `logos` or `steps`. A gallery holds up to 48 site image references (`assetId`, `alt`, optional `caption`) shown as `grid`, `masonry` or `featured`, with the shared lightbox. Gallery images use the same approval gate and public-asset allowlist as hero images through `private.pageforge_section_asset_ids`. Transfer files never carry them. The TypeScript schema in `packages/lib/src/schemas/page/pageforge.ts` and the database checks in `apps/my-dev-studio/supabase/migrations/20261205100000_pageforge_list_gallery_sections.sql` must change together. Block-based starters live in `packages/lib/src/services/pageforge/block-templates.ts`. Manual checks: [block templates guide](../testing/manual-testing.md#pageforge-block-templates).
