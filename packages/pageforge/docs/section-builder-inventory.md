# Section Builder inventory and migration evidence

[PFG-140](https://app.notion.com/p/43131f7bdb56819c9864d7c460708728) · 19 December 2026 · [Section Builder plan](../../../.agents/plans/2026-12-13-pageforge-section-builder.md)

**All 79 families have an editable example in the 189-entry catalog.** Of those families, 48 use starters, renderer examples, archived stories or the inquiry form. The other 31 use fictional public content. All nine previously deferred choices now have editable examples. Full visual equivalence and live app integrations need separate evidence.

## Reproduce the register

Run the [inventory check](section-builder-inventory.mjs) from the root of a full checkout. The first command verifies the baseline and prints counts. The second emits one record per family and path, including every master, source, prior filename, later rename or deletion, current candidate, renderer key and starter match.

```sh
node packages/pageforge/docs/section-builder-inventory.mjs
node packages/pageforge/docs/section-builder-inventory.mjs --json > /tmp/section-builder-inventory.json
```

The check compares sorted path lists with SHA-256 digests from GitHub and the [Notion source inventory](https://app.notion.com/p/43131f7bdb5681f280efcb44f02ab5db). It reads each [pinned category](https://github.com/yusufyilmz/mystudio/tree/d940422f0ab7485ef046df422ce9f1a57ee58cb9/.agents/plans/figma-section-catalog), joins the master ID to its local mapping and uses the mapping's explicit source. Look up a family's `sources` or a master's `file` in `paths`. Each mapping's historical blob contains the original variant and property definitions. A path retained by Git can still have changed behavior.

The report follows committed renames and tracks local moves that Git recognizes relative to `HEAD`. Local entries in `lineage` have `workingTree: true` instead of a commit ID. An untracked file cannot be matched this way. Investigate any `missing in checkout` entries before treating a component as removed.

### Check the native designs

The [19 December observation](section-native-variants.tsv) lists 534 distinct Figma child IDs and their exact variant labels. Join `Pinned master` to the 142 historical parents. The inventory validates unique child IDs, per-master counts and the two changes of parent. Each master has explicit comparison templates or its family's catalog candidates.

- 140 original parents still resolve. Of the original 142, 122 sit on archive pages with 411 child rows. Archive location gives provenance only.
- Accordion chapters and numbered FAQ items now use [DisclosureItem](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=220-2800). The Accordion and FAQ families both reference that shared set. All 12 chapter and eight numbered variants are retained in the observation. Compare [chapter](http://localhost:6006/?path=/story/ui-collections-disclosure-item--chapter) and [numbered](http://localhost:6006/?path=/story/ui-collections-disclosure-item--numbered) in the shared stories.
- Local Code Connect parsing returned 226 mappings. The authenticated dry run passed for the configured library. GalleryItem and DisclosureItem match current IDs in this snapshot. No mappings were published. The snapshot records existence and labels, leaving visual approval and runtime parity separate.

### Current library additions

The [active Sections page](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=2135-843) contains 24 sets with 186 children and 16 standalone components. Sixteen pinned parents account for 85 of these 202 rows. The [additional 24 parents](section-library-additions.tsv) account for the other 117. The two lists have disjoint component IDs. This is a separate count from the [December 12 snapshot](../../../.agents/plans/2026-12-12-ui-sections.md).

- Twelve structural or compatibility parents cover the shell, background and presets, heading, content, footer, group, grid, split, legacy header and two SectionFrame identities. Keep `_Section content` separate from `SectionFrame`.
- Five artwork parents support team, speakers and Atlas. The remaining seven are numbered service rows, index rows, a package item and plan comparison rows. Check them against the named family preset at each width. They do not create new saved block kinds.
- The report lists each current source or comparison candidate. Local Code Connect validation covers configured files only. A matching source, archive location or successful test leaves visual approval to the category owner.

### Compare historical options and stories

After building Storybook with `pnpm build:storybook` or `pnpm verify:full`, run `node packages/pageforge/docs/section-builder-inventory.mjs --json --storybook > /tmp/section-builder-inventory.json`. Without `--storybook` the report skips comparison to the local build.

- Use each family's `masters[].file` to find the corresponding mapping in `paths`. The catalog recorded 133 variant sets, nine single components and 534 historical snippets. The final mappings contain 90 enum reads with 237 choices and 85 boolean reads across those masters. The two additional mappings stay outside these totals.
- Inspect `properties` for the receiving instance, line, property name and each choice's exact source literal. For example, Services maps Renderer to Accordion, Cards, Carousel, Gallery, List or Tabs. A separate Specimen property controls width and language examples. Nested controls and repeated boolean reads can belong to children. Combining every choice would invent unsupported variants.
- Follow `storyFiles` to the story names and source lines. The final PR changed 131 surviving story files with 417 named exports. Of these, 369 belong to catalog families and 48 to shared or consumer files. The check looks for the same export in the traced file or a same-name candidate in the built Storybook index. Twelve matched in this build. Section and Review Section account for four. Fitness Agenda, Workout and Meal account for eight. All 12 passed in the focused browser tests. Renamed or consolidated stories need manual matching.
- `variantReview` records full historical equivalence. **Not verified** remains on each unresolved record. Names, file lineage, a successful local story or an older published snippet cannot establish visual or behavioral equivalence on their own.

### Review the 237 historical choices

The [comparison list](section-comparisons.mjs) gives every enum choice a review step in `properties[].values[].comparison`. The inventory fails if a catalog target disappears, a label is stale, a choice lacks a review step or the pinned counts change. `comparisonTemplates` can point outside the current family when the comparison uses another block, such as a video in a post. These are starting points for review. A saved example alone cannot establish equivalent behavior.

| Compare | Choices | Next check |
| --- | --: | --- |
| Specific catalog entry | 128 | Load the named example, compare the authored fields, edit and reorder it, reopen it and inspect the released page. |
| Responsive layout or artwork | 36 | Compare width, long copy, language, image proportions and crop with the pinned specimen. |
| Interaction | 9 | Exercise focus, disclosure and pointer behavior with keyboard and touch. |
| Heading or emphasis | 4 | Compare the timeline heading and emphasis against the original. |
| App state | 60 | Verify the owning app with fictional signed-in fixtures. A public example must never inherit these records. |

The two hero formats share one historical choice. The current marker appears in two separate timeline mappings. The other new comparisons cover countdown, post and product filters, property search, public job cards and index, and the basket. Use the [new checks](../../../docs/testing/manual-testing.md#pageforge-section-authoring) to verify each one. The two marker mappings still describe a design proposal.

The [app comparisons](section-app-comparisons.mjs) preserve all 60 reads, including both instances of the six bell states. Fifty-seven rows point to Studio and three to standalone shared controls. Each row points to its owner or closest surviving consumer and explains which states need a private fixture. The inventory fails if a referenced source or test disappears.

The 85 boolean reads, named stories and non-variant components are tracked separately. They do not inflate the enum total. Follow the [manual checks](../../../docs/testing/manual-testing.md#pageforge-section-authoring) and attach evidence to the owning ticket before approving a match.

## Which revision counts

[PR #233](https://github.com/yusufyilmz/mystudio/pull/233) used base `a33ccfe5`. The [migration register](https://app.notion.com/p/43131f7bdb568159a413fbaa0376dd99) captured the draft at `d940422f`. The [second commit](https://github.com/yusufyilmz/mystudio/commit/6131d196ee6b4f9bb6c83f30af8e6264f97c07bd) touched 31 paths, including three already in the draft. The final diff matches all 849 filenames returned by GitHub. Both diffs have 447 renames at 50% similarity.

| Compared with base     | All paths | Section tree | Other paths | Surviving section mappings |
| ---------------------- | --------: | -----------: | ----------: | -------------------------: |
| Reviewed draft         |       821 |          752 |          69 |                        143 |
| Merged head `6131d196` |       849 |          753 |          96 |                        144 |

The final commit changed the Assistant Conversation and Offer Comparison mappings and added the previously unchanged Section Frame mapping to the diff. The family and implementation counts stayed constant. The remaining 27 additional paths cover shared UI, documentation and tooling. The report retains them under `outside sections`.

Starting at merge `a14674ad`, the check follows first-parent renames through `ui_old`. At `e78c2cd3` plus the current editor changes, one of 753 section paths remains at its location, 214 moved, 16 were deleted by the PR and 522 were deleted later. For the other 96 paths the corresponding counts are 13, seven, one and 75. These are path dispositions. Replacement equivalence and retirement still need review.

## Family evidence

The first column links to SEC-CC-00 through SEC-CC-14. The next column links to the Section Builder implementation owner. **Traced** counts current Git-linked TSX paths out of each category's original family files. The six cross-category files are listed separately. Every family occurs once.

- **Starter** means a matching [catalog entry](../src/catalog/sections/catalog.ts) or a [recipe](../src/catalog/sections/catalog-recipes.ts) using a [registered example](../../../public-packages/ui/src/sections/RenderSection.tsx) or [archived story](../src/catalog/sections/catalog-examples.ts). The ten original choices are joined by 48 recipes using renderer keys, 40 based on historical stories, three additional authored plans and one independent Trainer programs recipe. The Pricing and Plan comparison entries correspond to the earlier PlanComparison stories, and Workshop comparison to TwoOffers. Subscription plans, Tickets and Programme are new examples.
- **Public example** means an editable illustration made with [19 editorial recipes](../src/catalog/sections/public-examples.ts) or [15 app examples](../src/catalog/sections/sample-content.ts). Weekly planner also belongs to Task Planner, so these 34 entries represent 33 families. Summary and Contact Form now also have starters. Each uses authored data. None grants access to a private workspace or connects a live provider.
- The [33 layout variations](../src/catalog/sections/catalog-variations.ts), [ten editorial layouts](../src/catalog/sections/editorial-layouts.ts), [six search layouts](../src/catalog/sections/search-layouts.ts), [two motion backgrounds](../src/catalog/sections/motion-layouts.ts) and [two time layouts](../src/catalog/sections/time-layouts.ts) are listed under each family’s `variations` in the report. The inventory rejects an unassigned layout, duplicate name or unknown family. See the [section contract](section-contract.md) for controls, storage, unsupported actions and a round-trip example. The [surface contract](section-surfaces.md) separates shared appearance controls from app-specific behavior.

| Category | Task | Masters | Traced | Starter | Public example |
| --- | --- | --: | --: | --- | --- |
| [03.00 · Structure & Composition](https://app.notion.com/p/43131f7bdb5681b085bfd22ec59fabeb) | [PFG-155](https://app.notion.com/p/43631f7bdb5681678746e145d5ffb7c5) | 8 | 8/13 | Heading, Rich Text, Accordion Section, Tabbed Section, Custom Content | — |
| [03.01 · Services & Pricing](https://app.notion.com/p/43131f7bdb56812bba1dc44a8173f1d8) | [PFG-145](https://app.notion.com/p/43431f7bdb5681449653da28ac475409), [PFG-146](https://app.notion.com/p/43431f7bdb568134a879ed437476d017), [PFG-147](https://app.notion.com/p/43431f7bdb56816f9cbeddf47a379ff5) | 9 | 6/16 | Services, Features, Pricing & Plans | — |
| [03.02 · Introduction & Identity](https://app.notion.com/p/43131f7bdb568167a462c42aae955f02) | [PFG-148](https://app.notion.com/p/43431f7bdb5681dfa41cf656f24893cc) | 10 | 11/18 | Hero, About, Profile, Team, Summary | — |
| [03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | [PFG-149](https://app.notion.com/p/43431f7bdb568197a5e3c979d5ef10de) | 23 | 15/37 | Projects, Case Study, Experience, Education, Skills & Expertise, Languages, Timeline | Downloads, Project facts · Case study |
| [03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | [PFG-156](https://app.notion.com/p/43631f7bdb5681cb8414e44532cfa6c3) | 15 | 16/32 | Showcase, Gallery, Video, Posts Grid, Blog Post | Social Feed, Article Content, Article intro · Reading layout |
| [03.05 · Contact & Conversion](https://app.notion.com/p/43131f7bdb5681c8844df02809bff302) | [PFG-157](https://app.notion.com/p/43631f7bdb5681c5b80dcfccde4a5481) | 10 | 8/17 | Contact Information, Contact Form, CTA, Social Links | Newsletter, Announcement |
| [03.06 · Education & Learning](https://app.notion.com/p/43131f7bdb568125b8b2ca8502d790c5) | [PFG-150](https://app.notion.com/p/43431f7bdb56817eac2cc31deebfea57) | 4 | 0/4 | Programs, Research & Teaching | — |
| [03.07 · Help & Reference](https://app.notion.com/p/43131f7bdb568105bc2eddbffdf8e0ac) | [PFG-158](https://app.notion.com/p/43631f7bdb56811dbc20c60b642529b5) | 9 | 12/18 | FAQ, How To, Quickstart, Legal Text, Table of Contents | — |
| [03.08 · Tasks & Productivity](https://app.notion.com/p/43131f7bdb56818da439d5e5faf49b88) | [PFG-159](https://app.notion.com/p/43631f7bdb56813aaac0cbc8bbfcb47d) | 13 | 3/15 | Dashboard Summary | Calendar, Task Planner, Board Collection, Kanban Board, Reminders, Notifications |
| [03.09 · Commerce & Catalogs](https://app.notion.com/p/43131f7bdb5681078af9c31830cb5176) | [PFG-160](https://app.notion.com/p/43631f7bdb56814e9cccff970f80d4cb) | 12 | 2/14 | Product Grid, Menu, Property Listings | Product Detail, Collection Grid, Cart & Checkout, Order Summary |
| [03.10 · Events & Booking](https://app.notion.com/p/43131f7bdb5681d3a58bcd87247e7cee) | [PFG-161](https://app.notion.com/p/43631f7bdb568135a9aacabfd9ebcbb7) | 6 | 1/6 | Event Listings, Event Schedule, Booking Link | Event Detail |
| [03.11 · Trust & Social Proof](https://app.notion.com/p/43131f7bdb56813c9528d8be3f9e794f) | [PFG-162](https://app.notion.com/p/43631f7bdb568134982efff02d276c06) | 7 | 11/15 | Testimonials, Clients, Credentials & Recognition, Stats | Reviews, Referrals |
| [03.12 · Fitness & Nutrition](https://app.notion.com/p/43131f7bdb568198944ecec80781d103) | [PFG-163](https://app.notion.com/p/43631f7bdb56814382b6d36ecb2da689) | 7 | 0/10 | — | Fitness Metrics, Fitness Agenda, Fitness Week, Workout, Meal |
| [03.13 · Jobs & Career](https://app.notion.com/p/43131f7bdb568115a42ffb27fb723dcc) | [PFG-164](https://app.notion.com/p/43631f7bdb5681c88c43ecd29d7f759d) | 6 | 3/8 | Job Listings | Job Tracker, Role overview, Job Detail |
| [03.14 · Assistant & Chat](https://app.notion.com/p/43131f7bdb56819cb59ec310dcc29fae) | [PFG-165](https://app.notion.com/p/43631f7bdb56816fbf42f41d2126d6aa) | 3 | 0/3 | — | Assistant Conversation, Chat Welcome, AI Prompt Starter |

The current `map` renderer falls outside the changed family files. The Work, Contact and Mixed starters have no one-to-one name match. Keep these visible in the [catalog](../src/catalog/sections/catalog.ts) without assigning them additional historical master IDs.

### Related work still requiring evidence

- [CustomPortfolioSection](../../../public-packages/ui/src/sections/CustomPortfolioSection.tsx) still dispatches portfolio renderer keys. [View-only previews](../src/editor/portfolio/section-catalog/LiveSectionPreview.tsx) and [profile reviews](../../../apps/devstudio/src/features/pageforge/portfolios/review-section/index.ts) have separate consumers. Compare prior variants, including stacked and row layouts of Project Facts, before retiring them.
- Project inquiry and Inline inquiry enable a local email draft only after an owner supplies a public recipient and releases the page. The older contact example remains editable text. The Download guide keeps author-entered file metadata and availability with each resource. By default no link is present. If an owner supplies an HTTPS link to a released portfolio CV, the [existing CV route](../../../apps/devstudio/src/app/%5Busername%5D/cv.pdf/route.ts) still checks public or password-protected access on each request. External hosts enforce their own file permissions. No file is uploaded or verified by the catalog.
- Newsletter, Cart & Checkout and Order Summary supply editable explanations and examples. Subscriptions, payments and order retrieval need their own authorized adapters. A booking link does not reserve a place.
- Calendar, boards, notifications, chat, fitness and jobs keep fictional examples on Sites. Their [connected implementations](section-support.md#connected-checks) read private data through the owning app. Test provider eligibility separately.

## Source and mapping outcomes

| Reviewed TSX role                                 | Survived PR | Traced now | Deleted later |
| ------------------------------------------------- | ----------: | ---------: | ------------: |
| Named by the 142 catalog masters                  |         134 |         60 |            74 |
| Other family helpers, editors and implementations |          91 |         35 |            56 |
| Extra Blog Page mapping                           |           1 |          1 |             0 |
| Shared or consumer support                        |           6 |          2 |             4 |
| Total                                             |         232 |         98 |           134 |

Of the 98 traced implementations, 96 moved to PageForge and two to shared Reviews. Thirteen deleted paths have same-name candidates. Nine candidate files supply active renderer keys (`shop-items`, `property`, `social-links`, `projects`, `technical-skills`, `plans`, `pricing`, `dashboard`, `testimonials`). These matches establish a current consumer. They still require comparison with prior variants and saved data. The four named support replacements below are tracked independently.

All 144 historical local mapping paths were later removed. The [Blog Page](../../../public-packages/ui/src/sections/editorial/BlogPageSection.tsx) component still serves `blog-page`. Its extra local mapping `435-6933` differed from the catalog Blog Post master `2293-846`. Recheck current native masters, local mapping validation, remote association and authorized publication independently. No current Code Connect state was inferred from the old snippets.

### Eight implementations removed in the PR

The PR supplied same-name candidates for all eight paths. [StepList](../../../public-packages/ui/src/sections/help/StepList.tsx) still serves the [steps renderer](../../../public-packages/ui/src/sections/content/SectionItems.tsx). [TeamSection](../../../public-packages/ui/src/sections/identity/TeamSection.tsx) serves `team`. The six later deletions now have replacements in Studio chat, Jobs, Trello and the shop and event importers. See [support and removed implementations](section-support.md) for per-path checks and retirement limits. The report retains the original path and candidate for each.

### Six shared outcomes

| Original file | Current consumer or candidate | Remaining review |
| --- | --- | --- |
| `home-section/faq.tsx` | [HomeFAQSection](../../../apps/devstudio/src/features/platform/home/sections/HomeFAQSection.tsx) using `@mystudio/ui/faq-list` | Compare prior semantics and localized answers. |
| `home-section/hero.tsx` | [HomeHeroSection](../../../apps/devstudio/src/features/platform/home/sections/HomeHeroSection.tsx) in [HomePage](../../../apps/devstudio/src/features/platform/home/HomePage.tsx) | Compare responsive media and actions. |
| `live-section-preview/live-section-preview.tsx` | [SectionGallery](../../../apps/devstudio/src/features/platform/home/SectionGallery.tsx) via `@internal/pageforge/portfolio/section-catalog` | Check editor selection for every migrated variant. |
| `renderers/renderers.tsx` | [RenderSection](../../../public-packages/ui/src/sections/RenderSection.tsx) | Compare saved renderer aliases and visibility. |
| `section/section-content-frame.tsx` | [Portfolio SectionFrame](../../../public-packages/ui/src/sections/core/SectionFrame.tsx) and [composed sections](../src/renderer/ComposedSection.tsx) | Compare heading variants, landmarks and optional backgrounds. |
| `studio/configured-section.tsx` | [ConfiguredSection](../src/editor/portfolio/ConfiguredSection.tsx) via `@internal/pageforge/portfolio/ui` | Recheck selection identity, filters and anchors across old documents. |

## Private controls

[Task and reminder controls](../../../public-packages/ui/src/sections/planning/index.ts) and [fitness views](../../../public-packages/ui/src/sections/fitness/index.ts) are available through `@mystudio/ui/sections/planning` and `@mystudio/ui/sections/fitness`. Their stories supply fictional data and callbacks. The [calendar](../../../apps/devstudio/src/features/calendar/components/CalendarWorkspace.tsx) and [fitness agenda](../../../apps/devstudio/src/features/fitness/components/FitnessWorkspace.tsx) connect these controls to signed-in accounts. The server verifies ownership and checks revisions on save. These controls are absent from the editable public document. The public examples retain editable, publishable text only.

## Verification boundary

### Local review after PR 266

The [legacy renderer test](../src/editor/portfolio/RegisteredSections.test.tsx) imports the original 42-block JSON file, saves a copy, reads it back and verifies public order and replacement IDs. It covers six aliases and ten earlier views without a section type. A separate project example verifies that private and unselected items stay out of both preview and public markup.

The 19 December Chromium check rendered each of the 189 serialized catalog entries with approved fixture media. All entries had visible bounds, no horizontal overflow and no duplicate IDs inside the section at 375, 768 and 1440 px. The same checks passed for 320, 360 and 400 px columns on a 1440 px screen. Platform Light, Platform Dark and Bloom gave 3,402 combinations. These measurements cover the rendered markup with Storybook styles. They do not measure pixel differences from Figma.

The design readback matched the IDs, parent and variant names of 534 pinned and 117 additional children. The public role cards and index passed search, open and closed filters and disabled link checks. Compare media order, contact icons, numbered FAQ rows, event dates and quote avatars with the originals before retiring anything. Keep private app controls separate from public samples.

The local [catalog](../src/catalog/sections/catalog.test.ts), [live examples](../src/editor/portfolio/section-catalog/LiveSectionPreview.test.tsx) and [registered sections](../src/editor/portfolio/RegisteredSections.test.tsx) tests passed. They exercise example rendering, selected layouts, saved sections, anchors and hidden content. Full responsive, keyboard, theme, reduced-motion and permission checks across the pinned variants remain open. Track data access and provider eligibility on the owning category cards above. The [Mezatonline handoff](https://app.notion.com/p/43131f7bdb56810a9fe2c5f1d91b681a) links to MT-127 through MT-129 in the separate marketplace backlog.
