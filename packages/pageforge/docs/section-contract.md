# PageForge section composition contract

[PFG-129](https://app.notion.com/p/43131f7bdb5681c78a73f301218117ed) · 18 December 2026 · [Family inventory](section-builder-inventory.md) · [Background and Card options](section-surfaces.md)

**Decision.** Store one ordered, editable section in a page placement. A catalog preset supplies initial values and fresh identities. A block supplies content. A connected widget can only refer to a host resource. The page owns placement and publication. A design variant, viewport or component name cannot introduce a new document kind.

## One portable record

The [strict draft](../../types/src/page/pageforge/section-draft.ts) owns the section and node types. This example uses a transparent decorative layer, a heading, two kinds of content and a footer link back to the first block. The optional foreground Cover is absent.

```json
{
  "id": "00000000-0000-4000-8000-000000000001",
  "document": {
    "kind": "composition",
    "schemaVersion": 2,
    "background": { "surface": "transparent" },
    "header": { "title": "Workshops" },
    "content": [
      {
        "id": "00000000-0000-4000-8000-000000000002",
        "kind": "text",
        "body": "Bring a sketchbook."
      },
      {
        "id": "00000000-0000-4000-8000-000000000003",
        "kind": "group",
        "layout": "grid",
        "children": [
          {
            "id": "00000000-0000-4000-8000-000000000004",
            "kind": "service",
            "item": { "title": "Bookbinding", "meta": "Saturday" }
          },
          {
            "id": "00000000-0000-4000-8000-000000000005",
            "kind": "service",
            "item": { "title": "Screen printing", "meta": "Sunday" }
          }
        ]
      }
    ],
    "footer": {
      "links": [
        {
          "id": "00000000-0000-4000-8000-000000000006",
          "label": "What to bring",
          "destination": { "type": "node", "nodeId": "00000000-0000-4000-8000-000000000002" }
        }
      ]
    }
  }
}
```

[Page drafts](../../types/src/page/pageforge/page-draft.ts) place each section exactly once by `sectionId`. A composition needs `presentation.variant = "composition"`. The [legacy reader](../../types/src/page/pageforge/schema.ts) keeps v1 text, hero, CTA, list and gallery variants. [PageDocument](../src/editor/preview/PageDocument.tsx) dispatches legacy pages and individual legacy records separately. The [Services proof](../../types/src/page/pageforge/section-composition.ts) uses v2 `list` with `content`. [Import](../src/sections/documents.ts) converts it to `composition`. A v1 list retains `items`. The [portfolio renderer](../../../public-packages/ui/src/sections/RenderSection.tsx) still owns profile-specific behavior.

## Fields, controls and rendering

[Capabilities](../src/sections/capabilities.ts) expose schema version 2, registry version 1, limits, fields, defaults, child kinds and commands. [Builder record](../../types/src/page/pageforge/builder.ts) version and save revisions are independent. [SectionBuilder](../src/editor/section-builder/SectionBuilder.tsx) edits the draft. [ComposedSection](../src/editor/preview/ComposedSection.tsx) supplies the public [Section](../../../public-packages/ui/src/sections/core/section/Section.tsx) slots. Shared UI receives props and children. Only the editor supplies selection tools.

| Draft field | Validation and authoring | Visitor result |
| --- | --- | --- |
| `name`, `anchor`, `preset`, `sectionType` | Layout edits the name and slug. Recipe metadata carries a key and positive version. Section type adds built-in or custom origin. | Anchor becomes the section ID. Labels and provenance have no executable behavior. |
| `width`, `alignment`, `theme` | Layout selects contained/full and left/center/right. Style controls write scoped [appearance choices](../../types/src/page/pageforge/section-presentation.ts). | A reading-width placement keeps the text narrow even when the section requests full width. Otherwise the section width overrides the placement default within the slot. |
| `background`, `cover` | [SurfaceFields](../src/editor/section-builder/SurfaceFields.tsx) edits decorative layers. Cover uses MediaFields plus a required `enabled` flag. | SectionBackground fills the frame behind content, transparent by default. Its image is built-in artwork. Cover renders a distinct site image after the heading. |
| `header` | Content and [RegionOptions](../src/editor/section-builder/RegionOptions.tsx) edit title, eyebrow, accent, description, variant, layout, textEffect, level 1–3 and stat label/value with optional caption/description. | Standalone previews keep the authored level, defaulting to 2. A grouped page [chooses one main heading](#page-headings). Without a title, eyebrow, copy and actions can still render. |
| `footer` | Supporting text, inline/stacked layout, divider, ordered links and linksLayout. | SectionFooter keeps links independent of its actions. Empty regions disappear. |
| `header.actions`, `footer.actions`, card and service `actions` | [ActionFields](../src/editor/section-builder/ContentControls.tsx) edits mixed button, studio-button, action-group (up to two buttons) and quick-links items. Regions add arrangement, wrap and showActions. | [SectionActions](../src/editor/preview/SectionActions.tsx) renders one action slot per region. Buttons add size, style and disabled state. Studio buttons default to primary. |
| `content`, group `children` | Outline and [GroupFields](../src/editor/section-builder/GroupFields.tsx) edit order, layout, alignment, gap and smallScreens. Split handles adjust leftPercent. | SectionContent contains one tree. ContentGroup arranges its children, with no second section frame. |

Every node has a UUID and a registered `kind`. Optional `enabled`, `visibility`, `theme` and `minHeight` (48–2,000) control display. Outline toggles the block, style tools set local overrides and the canvas handles sizing. The schema also accepts device flags independently of which controls a host exposes.

| Node | Source fields and controls | Rendering and limits |
| --- | --- | --- |
| `text` | [TextOptions and CopyFields](../src/editor/section-builder/BlockFields.tsx) edit heading, body, optional Markdown format and an existing inquiry recipient. | Plain text or [restricted Markdown](../src/editor/preview/FormattedText.tsx). Bound text stays plain. [Inquiry](../src/editor/preview/SectionInquiry.tsx) can open a visitor's mail app only with a configured address and host permission. |
| `card`, `service` | CopyFields edits title, description and body or list item title, meta and body. [Service controls](../src/editor/section-builder/ServiceLayoutFields.tsx) add details and highlight. Both accept media, actions and card settings. | [SurfaceCard](../../../public-packages/ui/src/sections/preview/SurfaceCard.tsx) uses the [surface manifest](section-surfaces.md). Highlight marks a featured offer. The composed view renders an existing HTTPS URL and retains the legacy icon without displaying it. |
| `media`, `video` | MediaFields edits assetId, alt (240 characters), caption (300), aspect (1:1, 3:2, 16:9) and crop (fill/fit). Video uses title, 11-character YouTube ID and optional poster. | Media resolves site assets through the host. A poster supplies the video image. |
| `gallery`, `faq` | ListFields preserves IDs when reordering images or questions. Edit media, question, answer, links and layout. | Gallery supports grid, featured and carousel plus masonry/cards via ItemCollections. FAQ uses accordion, tabs or carousel. |
| `links` | Edit labels, anchors, HTTPS URLs, newTab and row, grid or stack layout. Commands can supply page or local node IDs. | URLs exclude credentials. The host resolves pages. An unavailable page link disappears. New tabs isolate their opener. |
| `group` | Generic layouts accept mixed children. A collection constrains every child to the same permitted kind. | [ServiceCollection](../../../public-packages/ui/src/sections/preview/ServiceCollection.tsx) and [SemanticCards](../../../public-packages/ui/src/sections/preview/SemanticCards.tsx) reuse the ordered children and their labels. |
| `widget` | Only a collectionId and common node fields. Connected insertion requires host eligibility. | Reserved. The generic renderer returns no widget output. |

Service collections allow list, gallery, carousel, accordion, tabs, numbered, packages, comparison and index. Card collections allow bento, walkthrough, quotes, facts, metrics, steps, timeline, basket, filtered-index, filtered-grid, search-hero and search-listings. [BindingFields](../src/editor/section-builder/BindingFields.tsx) can bind text or card body to a collection kind, collection slug, entry slug and title/summary/body field. Card `titleSource.binding` accepts title only. The [page adapter](../src/pages/index.ts) resolves only supplied projections.

### Time, filters and checkout

- [Countdowns](../../../public-packages/ui/src/sections/preview/SectionCountdown.tsx) live on text blocks. Store a UTC target with seconds, a named display zone or UTC, and a completion message of 1–120 characters. Pausing freezes the digits while the deadline stays fixed. The initial render shows a dated fallback. A timeline may mark one card `current`. The first visible marked step wins if an import contains duplicates.
- [Filters](../../../public-packages/ui/src/sections/preview/SearchCollection.tsx) derive categories from visible card descriptions. Keywords search the rendered title, description and body after access and visibility checks. Search hero initially waits for a submission. Queries and selections stay in the browser. Cards can use existing entry bindings. No new listing service or customer records are required.
- [Basket and payment](../../../public-packages/ui/src/sections/preview/BasketCollection.tsx) renders authored order examples with payment disabled. A separate application may pass an authorized checkout to `BasketCollection` from `@internal/pageforge/preview`. That host owns the actual summary, fields, amount, pending state and payment callback. Published pages never provide the adapter or submit card data.

## Page headings

On a grouped page, [PageDocument](../src/editor/preview/PageDocument.tsx) uses the page title as the main heading by default. With `document.heading = "hero"`, it walks the placements in reading order. The first enabled composition header with a title or legacy hero with a heading qualifies only if the section is visible on every device. If no section qualifies, the page title remains the main heading.

The selected heading renders as `h1` on the standalone page. Other authored level-1 section headings render as `h2`. This leaves the saved section unchanged. The separate `document.header` setting controls vertical padding around the site name and navigation, with `standard` as the default and `compact` as the smaller option.

## Responsive layout and inheritance

- The page owns row widths, slot pinning, placement padding and visibility. Map native width presets to placement contained, reading or bleed. Use spacing and group gap for density. Compact is a shared UI preset. The document has no combined viewport/density axis.
- Stack, row, grid, split and masonry keep one reading order. Ordinary columns stack below a 48rem container unless `smallScreens` is keep. Split defaults to 33% left, other pairs to 50%, adjustable from 25–75%. Gap choices 8, 16, 24 and 32 select spacing tokens. Collection layouts have their own breakpoints.
- Fixed previews filter by phone, tablet or desktop. [Visitor visibility](../../../public-packages/ui/src/sections/preview/visibility.ts) responds to viewport changes. Focus, hover, scroll, active tab and current disclosure state stay local. An authored initial open setting can survive reload.
- Theme values cascade from site through page, row, slot, placement, section, nested group and block to the card's brand, mode and font. Omission inherits. Explicit false or none remains a choice. [Reset](../src/sections/fields.ts) removes the selected override. Null cannot clear a field. Disabling a region preserves its draft data.

## Validation and release boundary

The reader rejects unknown kinds, versions and fields, nested sections, a third group level, more than 24 children per list or 48 content nodes per section. Action, link and FAQ lists allow 24 entries each. A gallery allows 48 images. Items have independent IDs and do not consume additional group levels. Both section and page have a 250,000-byte UTF-8 limit.

[Identity checks](../src/sections/identity.ts) include hidden content. Section, node, action and item IDs must be unique across page content. Node destinations must resolve inside the section. Slug anchors are syntax-checked only. Moving preserves IDs. Duplication replaces nested IDs and matching local destinations while keeping eligible resource references.

[Commands](../src/sections/command-schema.ts) accept 1–48 operations per batch. [Proposals](../src/sections/proposals.ts) add a request ID, both versions and the owner, site, page, placement, section, selection and expected revision. The host supplies allowed operations, eligible assets, pages and collections. Review and acceptance replay the same reducer. Invalid or stale changes fail before replacement. Callbacks, credentials, raw styles and private records stay outside the document.

PFG-108 owns placement, PFG-123 personal copies and PFG-134 persistence. The [builder trigger](../../../apps/my-dev-studio/supabase/migrations/20261218090000_pageforge_section_contract.sql) checks new v2 writes for duplicate IDs across the page, missing section-local targets and invalid presentation or text options. The [layout migration](../../../apps/my-dev-studio/supabase/migrations/20261219122702_pageforge_section_layouts.sql) checks collections, milestones, countdowns and background media. It also reapplies visibility before resolving old image grants. Neither migration rewrites existing records or releases. Coordinate new fields across readers, SQL validation, writes, transfer and [release projection](../../../apps/my-dev-studio/supabase/migrations/20261217120000_pageforge_release_privacy.sql). Include each new asset reference in `private.pageforge_section_asset_ids`. Device visibility alone provides no access control. Only approved, unrevoked assets in the active release may reach visitors.

The [historical target migration](../../../apps/my-dev-studio/supabase/migrations/20261219124917_pageforge_historical_group_targets.sql) preserves groups stored empty in earlier public snapshots so existing links still resolve. A referenced empty group renders an invisible anchor. New releases still reject links to empty groups. Groups emptied by visibility filtering stay hidden.

## Reusable content in saved sections

The [section renderer](../src/editor/preview/ComposedSection.tsx) supplies the selected item, resolved body, image and actions. [SemanticCards](../../../public-packages/ui/src/sections/preview/SemanticCards.tsx) supplies the body or list structure. A collection switch changes presentation while each card keeps its ID, source fields and position. [Collection tests](../src/editor/preview/SemanticCards.test.tsx) cover editing, copies and rendered semantics.

| Body | Design and runtime owner | Example consumers and saved values |
| --- | --- | --- |
| Quote | [Testimonials](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=4217-5756) uses the card's media and action slots. The body uses a figure with a quotation and caption. | Testimonials and Project spotlight keep the quote in body, author in title and role in description. |
| Facts | [KeyValue](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=2232-5581) from `@mydevstudio/ui/key-value` | Contact information and Property use a definition list. The label is the title, with optional description and body in the value. |
| Metrics | [MetricCard](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=868-18931) from `@mydevstudio/ui/metric-card` | Project dashboard and Fitness metrics retain an authored label, displayed value, period and context. They fetch no account data. |
| Steps | [CodeBlock](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=947-18426) from `@mydevstudio/ui/code-block` inside an ordered list | How to and Quickstart retain order, title and instructions. Only a final fenced sample in an unbound body enables code copy. |
| Timeline | [Timeline](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=947-18532) and [TimelineItem](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=947-18527) from `@mydevstudio/ui/timeline` | Project timeline, Studies and Work experience preserve authored sequence and dates. If multiple copied items are current, only the first visible one is marked. |

The [media specimens](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=2787-7303) exercise narrow and wide body and video slots. The same [Media](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=950-18612) primitive displays approved foreground images and optional Cover. A video uses a validated provider ID. [Link actions](../src/editor/preview/SectionActions.tsx) resolve destinations through the host before rendering. Text formatting is opt-in. The shared [ContentText](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=2571-3437) specimen covers plain typography while the [formatted body](../src/editor/preview/FormattedText.tsx) owns supported Markdown.

## Category boundaries

The [inventory](section-builder-inventory.md#family-evidence) records family sources. These classifications describe current behavior. Historical visual parity and design approval require separate review.

| Category | Supported authored content | Constraints or deferred behavior |
| --- | --- | --- |
| 03.00 Structure | Headings, text, mixed groups, tabs and disclosures | Registered children only |
| 03.01 Services and pricing | Services, features, plan cards and comparisons | No checkout or subscription |
| 03.02 Identity | Hero, about, profile and team compositions | Optional local countdown and bundled motion. No account lookup |
| 03.03 Portfolio | Projects, skills, roles, timelines and resource metadata | Explicit HTTPS resources only. The destination checks file access. |
| 03.04 Editorial | Galleries, articles, posts and video | Site images and YouTube IDs only, no live social feed |
| 03.05 Contact | Links, calls to action and email drafts | No hosted submission or mailing list |
| 03.06 Education | Programs, research and teaching | No enrollment |
| 03.07 Help | FAQ, steps, legal copy and contents links | Anchor targets need review |
| 03.08 Productivity | Sample schedules, boards and reminders | No private workspace sync |
| 03.09 Commerce | Filterable catalogs, menus and example orders | No cart mutation or payment |
| 03.10 Events | Schedules and booking links | No reservation |
| 03.11 Trust | Quotes, credentials and metrics | No review or referral processing |
| 03.12 Fitness | Sample workouts, meals and metrics | No personal health data feed |
| 03.13 Career | Role descriptions and sample trackers | No application submission |
| 03.14 Assistant | Sample conversation and prompts | No visitor model call |

[Planner controls](../../../public-packages/ui/src/sections/planning/index.ts) accept the host’s authorized task list or reminder schedule. Missing handlers disable edits. Rejected saves retain the input for retry. [Fitness views](../../../public-packages/ui/src/sections/fitness/index.ts) accept a host-supplied agenda, workout or meal with explicit access. No access renders nothing. Pending and read-only views disable writes. These props never enter a builder record. The application remains responsible for authorization, scheduling, persistence and delivery.

The [shop and event importer](../src/sections/import-section.ts) translates the previous section inputs into the same validated blocks and actions. Product images need an approved asset on the current site. Check the preview and each link before adding. An owner may direct visitors to the merchant or registration page. Closed events omit the action. The importer stores no cart, checkout session or booking state.

[Studio integrations](section-support.md#connected-checks) supply private controls in the relevant apps. The same controls cannot request an account or provider from a published composition.

## Verify the contract

Run the focused checks from the repository root.

```sh
pnpm exec vitest run --project @internal/types --project @internal/pageforge packages/types/src/page/pageforge packages/pageforge/src/sections packages/pageforge/src/editor/preview packages/pageforge/src/editor/section-builder
```

Follow the [connected editor guide](../../../docs/testing/manual-testing.md#pageforge-section-authoring) with a disposable owner. Duplicate a group, move a child, hide and restore Cover, clear a theme override and reload. Check the original IDs, copied links, sibling colors and phone order. Verify release redaction separately as a visitor. A rejected write must leave the previous revision readable. Hosted rollout and visual approval are separate checks.
