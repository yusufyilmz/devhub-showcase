# MyDevStudio UI Implementation and Code Connect Plan

December 8, 2026

**Goal** — Implement approved Figma UI in its owning React folders, verify parity in Storybook and relevant product surfaces, then connect eligible reusable families to their canonical Figma masters.

**Status** — React implementation and mapping continue in folder-sized batches. Historical checks are recorded below. Mark a task complete only after recording current evidence.

## Scope and intake

The [UI Review Master Plan](2026-12-08-ui-review-master-plan.md) owns review order and readiness. The [Figma UI Ready register](../../docs/designs/figma-ui-ready.md) is the sole intake for UI folders and eligible Section Library folders. Start with a ready record for the exact folder and use its approved family, variant and state scope. The [Figma Design Library Plan](2026-12-08-figma-design-library-plan.md) supplies native library decisions, dependencies and component gap references. Page and product release work follows the Section Library and depends on approved designs and verified shared components.

Read root and scoped `AGENTS.md` and applicable repository skills. Inspect the active checkout for source, exports, stories, consumers and existing mappings. Preserve compatibility, saved preferences, user data, accessibility and unrelated work.

## Checks during folder work

Skip documentation lint, link checks and full verification for plan, register and evidence edits. When React changes, run the affected tests and inspect the changed stories against their approved Figma states. Reuse those results across register rows for the same master. When mappings change, use P3.5 once per affected configuration after the folder edits. Run both parsers if a shared configuration change affects both. Use the existing PR and release stages for repository-wide checks.

## Folder workflow

1. Confirm the register entry against the canonical [Figma library](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio). Keep the Figma folder hierarchy and names as the ownership and batch structure. Carry forward each family's node ID or key, approved properties and variants, dependencies and review evidence.
2. Determine which existing React components to keep or update and which approved missing components to implement. Resolve ownership and dependencies through the shared package and its public exports. Keep an existing compatible implementation when it satisfies the approved contract.
3. Verify approved visual and behavioral parity for the folder in Storybook and a representative consumer as applicable. Record widths, themes, states, accessibility and the exact checks run. Resolve or document gaps before progressing. Apply the same folder workflow to the Section Library after the shared UI dependencies are ready, then implement the approved Pages using the verified library.
4. Inventory, repair and add eligible Code Connect mappings only after the folder's Figma and React contracts are stable and verified. Keep mapping categories aligned with Figma ownership. Record local validation, authenticated dry-run and authorized publication with Dev Mode readback as separate results.
5. Link the React and mapping evidence to the corresponding ready record. Return unresolved design questions through the master review workflow and React gaps to the owning implementation task. Keep the affected family open while a prerequisite is unresolved.

Record the shared contract once for each reusable family:

`Folder | Family | Figma node/key | React source | Public export | Approved props/variants | Story | Parity evidence | Remaining gap`

## React implementation

### P2.1 — Audit Figma and React parity

- Use the finalized [MyDevStudio Figma library](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio) as the design source of truth.
- Inventory approved Figma component families and existing React exports.
- Classify each component as Keep, Update, Create, Move, Merge or Exclude.
- Compare component properties, variants, slots, themes and responsive behavior.
- Identify missing implementations and incompatible public APIs.
- Reuse current test, build and Storybook baselines. Refresh the affected evidence when the implementation changes.
- Record approved ownership and dependencies.
- Reuse the inventories from the Figma plan rather than duplicating them.

### P2.2 — Synchronize foundations, themes and variables

Complete foundation changes before implementing dependent components.

- Compare finalized Figma variable collections with `packages/ui/src/styles/tokens` and existing theme definitions.
- Synchronize primitive, semantic and component tokens.
- Synchronize supported brand palettes and Light/Dark appearance modes.
- Implement the approved Platform Dark default for platform interfaces and generic page designs.
- Preserve independent customer themes, branded templates and saved appearance preferences.
- Synchronize typography, spacing, sizing, radius, borders, shadows and gradients.
- Preserve the four shadow levels: `none`, `soft`, `medium`, `strong`.
- Verify theme persistence, SSR, hydration and appearance switching.
- Resolve approved contrast findings, including affected light Violet, Emerald and Slate states.
- Preserve Georgia in React and the documented Source Serif 4 Figma stand-in.
- Reconcile the shared Background and Glow components.

Support the approved Background effects:

| Effect | Implementation requirement |
| --- | --- |
| `home-orbit` | Preserve the existing homepage visual composition |
| `login-orbit` | Reusable login orbit effect |
| `milky-way` | Shared assistant and chat backdrop |
| `folded-light` | Site creation effect |
| `portfolio-halo` | Portfolio and library compositions |
| `aurora` | General soft atmospheric effect |
| `grid` | Subtle workspace and planning effect |
| `spotlight` | Focused content and settings effect |
| `waves` | Preview and editorial effect |

Verify existing additional effects and their supported configuration. Implement reduced-motion alternatives and avoid unnecessary animation in utility interfaces.

### P2.3 — Align UI architecture with Figma

Organize shared components according to their approved Figma ownership.

Target structure under `packages/ui/src`:

| Directory | Responsibility |
| --- | --- |
| `styles` | Design tokens, colors and foundations |
| `theme` | Theme provider, palettes and preferences |
| `icons` | Shared icons |
| `core` | shadcn primitives |
| `typography` | Typography, Eyebrow, PageHeading and SectionHeading |
| `actions` | Buttons, CTA and action bars |
| `cards` | Card families and reusable panels |
| `forms` | Inputs, selection controls and forms |
| `overlays` | Dialogs, sheets, popovers and menus |
| `feedback` | Alerts, badges, statuses and loading states |
| `layout` | Layout primitives, Background, Hero and Paper |
| `planning` | Calendars, scheduling, tasks and boards |
| `socials` | Activity, comments and social components |
| `editors` | Editor controls, preview and selection components |
| `displays` | Collections, media, data and document displays |
| `navigation` | Navigation, headers, footers and menus |
| `chat` | Shared chat and assistant presentation |
| `customizers` | Theme and component customization |
| `assets` | Approved reusable visual assets |
| `sections` | Reusable website and application sections |

Keep product-specific modules such as `pageforge`, `portfolio` and `studio` separate where they own domain behavior.

- Establish the dedicated Typography directory.
- Reconcile the current `display/typography`, `layout/page-header` and `sections/section/section-heading.tsx` implementations.
- Align the existing `display` category with the approved Displays ownership.
- Move generic components to their appropriate owners.
- Review circular dependencies and package boundaries.
- Update package exports, subpath imports, tests and consumers.
- Provide compatibility exports where required.
- Align Storybook categories and component titles with Figma.
- Update affected architecture documentation and catalogs.
- Verify existing apps continue to build after migration.

Migrate ownership where the approved contract requires it and preserve public API compatibility.

### P2.4 — Reconcile existing UI components

Implement approved component improvements in dependency order:

1. Typography and Core.
2. Actions and Cards.
3. Forms and Overlays.
4. Feedback and Layout.
5. Planning and Socials.
6. Editors, Displays and Navigation.
7. Chat, Customizers and Assets.

- Compare existing implementations with approved Figma masters.
- Reconcile all Heading, PageHeading and SectionHeading variants.
- Separate semantic heading levels from visual typography variants.
- Verify all approved text, boolean, variant, slot and nested component properties.
- Reconcile Button, StudioButton, CTABlock and Progress pilot findings.
- Verify accessible icon-only actions and the StudioButton loading indicator.
- Preserve backward-compatible component defaults.
- Remove unnecessary duplicate implementations.
- Update stories, documentation and tests for changed components.

### P2.5 — Implement missing UI components

Use the ready folder record and its approved component gap references.

- Implement approved missing reusable components.
- Extend existing components instead of creating duplicates.
- Reconcile page-derived patterns, including selection action bars, editor toolbars, preview toolbars, settings rows, layout pickers and planning controls.
- Reconcile existing React implementations that lack matching Figma contracts.
- Complete ThemeCustomizer and ComponentCustomizer parity.
- Support meaningful states, responsive layouts and semantic variables.
- Add Storybook stories, tests and public exports.
- Keep unapproved concepts, including FolderStack alternatives, outside implementation scope.

### P2.6 — Generalize homepage and page components

Use the approved Homepage Component Review and page-derived component references attached to the ready record.

- Audit `packages/ui/src/sections/home-section`.
- Review the existing [Platform Dark Storybook homepage](http://localhost:6006/?path=/story/apps-my-dev-studio-views-home-home-page--signed-in&globals=brand:platform;mode:dark).
- Extract reusable components into their approved shared UI categories.
- Remove unnecessary Home prefixes from genuinely reusable components.
- Reconcile carousel, masonry, ThemePicker, ThemeLab, SectionLibrary, ChatLauncher, FAQ and CTA compositions.
- Reuse existing Carousel, MasonryGrid, ItemCollections and other compatible components.
- Parameterize content, actions, variants and configuration.
- Keep route-specific behavior, data loading and translations with the appropriate application owner.
- Update exports, consumers, stories and tests.
- Preserve the approved homepage appearance and behavior.

Compose Pages from reusable components owned by the shared library.

### P2.7 — Reconcile the Section Library

Start each approved section scope once its own shared UI dependencies have passed parity. Connect eligible reusable section masters after the section-level React checks pass.

- Implement all approved reusable section families and variants.
- Verify section composition, spacing and heading contracts.
- Reuse finalized shared UI components.
- Resolve remaining nested Checkbox, Button, Tabs and heading dependency findings.
- Preserve approved Services variants and editorial layouts.
- Complete missing Skills and Languages desktop specimens where applicable.
- Verify existing section data contracts and registry IDs.
- Review mixed-page compositions, empty states and long content.
- Update section editors, renderers, catalogs and stories.

#### December 9 section implementation queue

The [epic](https://app.notion.com/p/43131f7bdb56816fadf0f7e45a0bff72) and [implementation board](https://app.notion.com/p/5cc31f7bdb56828d806b81a055a07fc1?v=43131f7bdb568147ac65000c8e7cf986) track one task per current Figma category. The live December 9 inventory contains 15 categories and 79 family groups. Notifications, Event Detail and Job Detail are present in Figma in addition to the 76 families in the earlier handoff. The owner confirmed all 15 folders are ready for implementation. Use the current names for ownership, Storybook and new mappings. Existing ready records may carry older category numbers or family names.

1. Start with [Services](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=262-6256) in 03.01. Its ready row identifies the approved static scope, existing `ServicesSection` and local mapping. Verify those before extending coverage.
2. Within each task match the live master ID or key and exact layout to the ready record. Record old name → current family where needed. A renamed group can contain several masters. Read the live master and its variants for layouts added after the register was written. Record what you could verify against the design and which comparisons remain open when the live reference is inaccessible.
3. Run independent approved families in parallel. Coordinate shared registry or export edits. Hold only the family that needs an unfinished UI dependency. Reuse shared headings, controls and semantic surfaces. Keep saved section types, template content and existing public imports working through any rename.
4. For each family, link the master, implementation, export and story. Compare approved desktop and mobile layouts and exercise the editor or renderer that consumes them. Record the focused check and any excluded variants. Then follow P3.4–P3.7. Batch local parsing by changed configuration. Track authenticated dry-run and authorized publication with Dev Mode readback separately.

| Category task | Current Figma families | Consolidations and follow-up scope |
| --- | --- | --- |
| [03.00 · Structure & Composition](https://app.notion.com/p/43131f7bdb5681b085bfd22ec59fabeb) | Heading, Rich Text, Accordion Section, Tabbed Section, Custom Content | — |
| [03.01 · Services & Pricing](https://app.notion.com/p/43131f7bdb56812bba1dc44a8173f1d8) | Services, Features, Pricing & Plans | Comparison → Pricing & Plans. Check the existing comparison layout. |
| [03.02 · Introduction & Identity](https://app.notion.com/p/43131f7bdb568167a462c42aae955f02) | Hero, About, Profile, Team, Summary | — |
| [03.03 · Portfolio & Resume](https://app.notion.com/p/43131f7bdb56818cb886ccce4c49be00) | Projects, Case Study, Experience, Education, Skills & Expertise, Languages, Downloads, Timeline, Project Facts | Resource Downloads → Downloads. Experience includes Work Experience, Education includes Studies, and Skills & Expertise includes Technical Skills. |
| [03.04 · Media & Editorial](https://app.notion.com/p/43131f7bdb5681b9bc38f2d330f4dfbb) | Showcase, Gallery, Video, Social Feed, Posts Grid, Article Content, Article Intro, Blog Post | Video includes YouTube. Social Feed includes Instagram and Pinterest. |
| [03.05 · Contact & Conversion](https://app.notion.com/p/43131f7bdb5681c8844df02809bff302) | Contact Information, Contact Form, CTA, Newsletter, Social Links, Announcement | Location & Opening Hours → Contact Information. |
| [03.06 · Education & Learning](https://app.notion.com/p/43131f7bdb568125b8b2ca8502d790c5) | Programs, Research & Teaching | — |
| [03.07 · Help & Reference](https://app.notion.com/p/43131f7bdb568105bc2eddbffdf8e0ac) | FAQ, How To, Quickstart, Legal Text, Table of Contents | — |
| [03.08 · Tasks & Productivity](https://app.notion.com/p/43131f7bdb56818da439d5e5faf49b88) | Dashboard Summary, Calendar, Task Planner, Board Collection, Kanban Board, Reminders, Notifications | Task Planner includes Daily Tasks and Weekly Planner. |
| [03.09 · Commerce & Catalogs](https://app.notion.com/p/43131f7bdb5681078af9c31830cb5176) | Product Grid, Product Detail, Collection Grid, Menu, Property Listings, Cart & Checkout, Order Summary | — |
| [03.10 · Events & Booking](https://app.notion.com/p/43131f7bdb5681d3a58bcd87247e7cee) | Event Listings, Event Schedule, Booking Link, Event Detail | Availability & Booking → Booking Link. |
| [03.11 · Trust & Social Proof](https://app.notion.com/p/43131f7bdb56813c9528d8be3f9e794f) | Testimonials, Reviews, Referrals, Clients, Credentials & Recognition, Stats | Certifications & Licenses → Credentials & Recognition. |
| [03.12 · Fitness & Nutrition](https://app.notion.com/p/43131f7bdb568198944ecec80781d103) | Fitness Metrics, Fitness Agenda, Fitness Week, Workout, Meal | — |
| [03.13 · Jobs & Career](https://app.notion.com/p/43131f7bdb568115a42ffb27fb723dcc) | Job Listings, Job Tracker, Role Overview, Job Detail | Role Overview is the concise role summary. Job Detail owns the full posting. |
| [03.14 · Assistant & Chat](https://app.notion.com/p/43131f7bdb56819cb59ec310dcc29fae) | Assistant Conversation, Chat Welcome, AI Prompt Starter | — |

The seven requested additions are present in Figma. Offer Comparison, Resource Downloads, Location & Opening Hours, Availability & Booking, and Certifications & Licenses extend their existing families. Event Detail and Job Detail have their own family groups.

#### December 9 implementation audit

The December 9 [Figma update](../../docs/business/mydevstudio-section-library-update-2026-12-09.md#canonical-sets-and-viewport-targets) records native masters and desktop/mobile previews for all seven additions. Their viewport IDs and published properties are separate checks. The existing [Plans](../../packages/ui/src/sections/services-and-pricing/pricing-and-plans/plans-section/PlansSection.tsx) component and its [local mapping](../../packages/ui/src/sections/services-and-pricing/pricing-and-plans/plans-section/PlansSection.figma.ts) cover the earlier Plans master.

On `4826e228`, the [Ready register](../../docs/designs/figma-ui-ready.md#ready-handoffs) has 69 distinct Ready section target IDs. The React configuration parsed 166 entries overall. Of the 69 Ready targets, 44 have a matching local mapping and 25 need an ownership or eligibility check for that exact ID. Some are internal layout specimens or consumer-specific designs. This inventory measures local coverage. It leaves React parity, authenticated dry-run and Dev Mode verification open.

| Scope | Implementation finding |
| --- | --- |
| Services | Existing public renderer and mapping. The generic Cards presentation and Numbered editorial required React changes. See the [pilot record](figma-ui-folders/03.01-services.md#december-9-react-and-code-connect-pilot). |
| Features | The [React renderer](../../packages/ui/src/sections/services-and-pricing/features/FeaturesSection.tsx) supports Product bento and Walkthrough. Chromium checked all six [approved specimens](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=435-8347) at the authored widths. The [local mapping](../../packages/ui/src/sections/services-and-pricing/features/FeaturesSection.figma.ts) now selects the appropriate layout for each specimen. See [manual checks](../../docs/testing/manual-testing.md#section-library-features). |
| Ready source gaps | Case Study (`1022:5717`), Article Content (`1022:5852`), Research and Teaching (`2012:1091`) and Programs (`2013:1385`) have no matching mapping. Verify the shared placement and renderer contract before mapping. |
| Remaining Ready scopes | Resume per master and variant using the current category tasks above. Exact live comparison was interrupted by the Figma MCP read quota. |

#### December 9 category verification

The Mezatonline migration at `88c6d4f5` dropped the 70 Section Library handoff rows. They were restored from merged PR #226 alongside the migration’s documentation. A Ready row still records approved design scope. Runtime verification and Code Connect publication remain separate.

| Current owner | Verified implementation | Open scope |
| --- | --- | --- |
| 03.00 Structure & Composition | Heading accent, Rich Text Reading and Pull Quote, Accordion and Tabs initial states, and Custom Notebook and Specimen Board. Twenty-two browser stories and 11 evaluated local mapping examples passed. The consolidated static build rendered all nine scenarios at 1440, 768 and 375 px without section overflow. | Dev Mode readback. |
| 03.01 Services & Pricing | Responsive Features Bento and Walkthrough. Services Packages and Service index use existing section data. Twelve Services browser stories and four scoped unit tests passed. Plans workshop cards and the existing two-offer comparison passed six checks at 1440, 768 and 375 px. | Browser save and reload for the added layouts. The new Offer comparison still awaits its own Ready handoff. |
| 03.02 Introduction & Identity | Hero, About, Profile and Team now support the approved compositions. Twenty browser stories and eight Hero unit tests passed. The opt-in About Hero split and featured Summary passed desktop, tablet and phone geometry checks. About Field notes and linked Team members map through their existing public exports. | Exact reference portrait downloads returned HTTP 403. |
| 03.03 Portfolio & Resume | Verified Skills desktop, improved Languages columns and Skills Accordion behavior, and updated Timeline, Portfolio Projects and featured Summary. CV Download now gives the action priority on phone and retains the light document thumbnail. Education uses a wider credential card on phones. These layouts were checked in Chromium at 1440, 768 and 375 px. New Case Study passed desktop and phone content checks. | Exact Case Study artwork and library edit access. The separate Skills renderers master also needs library edit access. About Me and Experience still need comparison, and downloadable PDF output and print formatting need their own checks. |
| 03.04 Media & Editorial | Added Article Content. Blog Page now uses the approved serif masthead and responsive Earlier stories region. Checked generic Posts Grid, Gallery Carousel and Video in Chromium. A local MP4 verified native playback and pause. | Article artwork and the Video fixture host returned HTTP 403. Article Content needs library edit access. Branded gallery and editorial spreads need their exact assets and handoff, and social provider playback remains open. |
| 03.05 Contact & Conversion | Fixed Contact Form, Contact Info, CTA and Newsletter. Four story files passed 14 Chromium cases. The Contact Form mapping emitted the correct layout for all six mocked variant combinations. Fifteen static browser checks covered the three widths. | Branded Visit and Booking proposals need a PageForge authoring contract. External signup and the user’s email app remain external actions. |
| 03.06 Education & Learning | Added public Research & Teaching and Programs compositions. Five Chromium story cases and ten static desktop and phone checks passed. | Exact Programs artwork and Figma library edit access for both masters. |
| 03.07 Help & Reference | Updated Quickstart, Legal Text and Table of Contents. Quickstart has keyboard-accessible command copy and feedback. Narrow Legal Text keeps navigation when there is more than one clause. Eleven Chromium story cases and three mocked mappings passed. | FAQ and How To still need exact Ready handoffs. |
| 03.08 Tasks & Productivity | New read-only Weekly Planner overview and compact agenda. Two Chromium story tests passed. | The master requires library edit access. Daily Tasks and Reminders need an adopting workspace. Calendar editing and the Fitness reminder dispatcher retain their existing owners. |
| 03.09 Commerce & Catalogs | New static Announcement Ticker supplies a keyboard-scrollable narrow view. | Product Detail, Collections and Checkout still need their consuming storefront contracts and appropriate data providers. |
| 03.10 Events & Booking | New Event Schedule switches between the approved day layouts with keyboard activation. The schedule, announcement and prompt starter passed four Chromium story cases together. Calendar Link puts the existing duration and availability before a single booking link for the standard one-entry layout. | Registration and overlapping tracks remain part of the consuming event app. Calendar Link needs a real booking destination for end-to-end verification. The new Booking and Event Detail designs await their exact handoffs. |
| 03.11 Trust & Social Proof | The approved Testimonials and Stats variants use the current section contracts. Ten Chromium cases passed with the real local stylesheets. Eight further cases verified paired and compact Clients marks and the ruled Awards rows, including their alternate renderers. The existing mapping files resolve their public exports. | Reviews, Referrals and the remaining Credentials & Recognition specs still need separate runtime comparison. |
| 03.12 Fitness & Nutrition | Reviewed the [current sample route](../../apps/my-dev-studio/app/%5Busername%5D/sample-fitness/page.tsx) and [existing assistant views](../../apps/my-dev-studio/views/fitness). | The sample route is a placeholder. Workouts, meals and reminders need their owning runtime and a verified persistence and recovery contract. Dashboard also has open Planning dependencies. |
| 03.13 Jobs & Career | Traced the [private Job Hunter route](../../apps/my-dev-studio/app/studio/jobs/page.tsx) to its workspace guard. | Verify the private tracker and the separate curated public listing data source. Role and application states require their own route tests. |
| 03.14 Assistant & Chat | Added the public PromptStarter composition using ChatComposer and explicit draft selection. Chromium verified the Studio and visitor Chat Welcome story compositions at all four approved widths. Desktop uses three starter columns, phone stacks them, and selecting a starter keeps the draft editable. | PromptStarter requires library edit access. The welcome variants link to existing shared dependencies in Figma. Exact live snippet and artwork readback remain open. |

Use the [Section Library manual guide](../../docs/testing/manual-testing.md#section-library-layouts) for the routes and fixture actions. The [December 9 Code Connect audit](2026-12-09-section-code-connect-audit.md) retains the full category inventory and its earlier live readback evidence. Both configurations parsed 190 distinct canonical targets with resolved source files on this pass. Figma’s tool quota prevented additional live reads, and this environment had no CLI access token for authenticated dry-runs.

#### Full Section Library follow-up

The [Storybook Section Library](../../apps/storybook-app/.storybook/section-library.ts) uses the current 15 Figma category names and links a representative story and Figma group for each family. The inventory has 79 family groups and 98 representative story links. The sidebar preserves existing story IDs and uses the same component story files. The [manual checks](../../docs/testing/manual-testing.md#section-library-layouts) identify representative variants to run. The [Ready register](../../docs/designs/figma-ui-ready.md#section-library-follow-up-checks) records the source used and the remaining Figma and consumer checks.

| Category | Changes and checks | Open scope |
| --- | --- | --- |
| 03.00 Structure & Composition | Indexed all five existing families by the live folder names. | Figma Dev Mode readback. |
| 03.01 Services & Pricing | Added Offer Comparison as a separate pricing composition. Preserved Services, Features and the earlier Plans comparison. | Live Offer Comparison review and mapping eligibility. |
| 03.02 Introduction & Identity | Added the About Me tablet identity and biography layout, including the monogram and résumé actions. Checked 375, 768 and 1440 px in Chromium. | Reference portrait and exact About Me comparison, including the authored baseline measurements. |
| 03.03 Portfolio & Resume | Added Career History, Project Facts Row and Stack, and Resource Downloads alongside CV Download. | Authenticated Code Connect validation and live asset URLs for consumer-supplied downloads. |
| 03.04 Media & Editorial | Added two branded Gallery layouts, three Posts layouts, the Showcase gallery and homepage feature list, Article Intro, and three Blog Post cover layouts. Confirmed the Featured Reel overlay and keyboard playback, and added local consent checks. | Original branded artwork, exact motion and real social player behavior. Some masters require library edit access. |
| 03.05 Contact & Conversion | Added Location & Opening Hours, Visit and Booking, Visit Details and a Social Links story. | Real restaurant address, map, and booking destination verification. Visit Layouts requires library edit access. |
| 03.06 Education & Learning | Indexed the existing Programs and Research & Teaching variants. | Exact Programs artwork and Figma library edit access. |
| 03.07 Help & Reference | Indexed all five families. Checked FAQ keyboard disclosure and How To's ordered steps. | Exact live reference readback for FAQ and How To. |
| 03.08 Tasks & Productivity | Added Daily Tasks list, inline editing, grid and focus session, plus Board Collection, Kanban Board, Reminders and the Notifications dialog. Kept Weekly Planner and Calendar. | Workspace data, persistence, dispatch, and exact comparison for designs that hit the Figma quota. |
| 03.09 Commerce & Catalogs | Added Product Detail, Collections, Basket and Checkout, and Order Summary. Added fixtures for both Menu modes, Product Grid and Property Listings. | Real catalog, basket, tax and payment providers. Exact Figma comparison and mapping eligibility. |
| 03.10 Events & Booking | Added Weekly Sessions, Availability & Booking, Event Listings and Event Detail. | Booking and registration destinations and Figma readback. |
| 03.11 Trust & Social Proof | Added Certifications & Licenses and Review and Referral fixtures. | Exact Review and Referral comparison and eligibility for the new certifications master. |
| 03.12 Fitness & Nutrition | Added Summary and Dashboard Metrics, Fitness Agenda, Fitness Week, the seven-day selector, Meal Checklist and Logged, and Workout with editable notes, reps and load, plus four logger states. | Adopting Fitness workspace, persistence, timer and reminder dispatch. Exact comparison where the Figma quota blocked the design. |
| 03.13 Jobs & Career | Added curated public listings, Tracker status lanes, Role Overview and Job Detail. | Live designs that hit the quota, data integration, owner authorization and application workflow. |
| 03.14 Assistant & Chat | Added Assistant Conversation and indexed the existing Welcome and Prompt Starter stories. | Live conversation delivery and authorization, and Code Connect eligibility for the new composition. |

The colocated Experience and Video templates were updated for Career History and Featured Reel. Both Code Connect configuration files parsed successfully with 190 distinct targets. Mocked snippet evaluation checked both Experience Layout values and editable Video text. Figma throttled eligibility checks for new masters and reported missing library edit access for Gallery Layouts, Visit Layouts and Reminders. Authenticated dry-run and publication remain pending review.

### P2.8 — Implement approved pages and templates

Start approved Page compositions after the required shared UI and Section Library work. Verify that each page consumes the appropriate shared contracts.

#### Page implementation boards

| Board | Figma folders |
| --- | --- |
| [Platform pages](https://app.notion.com/p/5cc31f7bdb56828d806b81a055a07fc1?v=43131f7bdb5681cb953f000cb6909bde) | 04 Marketing & Access and 06.01–06.02 Template Library discovery, preview and application |
| [Studio pages](https://app.notion.com/p/5cc31f7bdb56828d806b81a055a07fc1?v=43131f7bdb5681d4a201000c94449dd2) | 05.01–05.06 signed-in Studio flows |
| [User pages](https://app.notion.com/p/5cc31f7bdb56828d806b81a055a07fc1?v=43131f7bdb5681a0a939000c4a5db396) | 07 Website Pages, 08.01–08.05 Templates and 09.01–09.07 User Applications, plus [Notifications](https://app.notion.com/p/43131f7bdb568111a4c9c3ef63e10b08) |

Each folder task links its Figma groups and related backlog work where identified. Start a page when its own sections are ready. Verify the actual route on desktop and phone, then link implementation evidence and eligible shared-component mappings. Track Notifications as a private user-app inbox with read/unread, loading, empty and retry states. Confirm its page design before starting React.

#### Platform

- Reconcile Marketing and Access pages.
- Implement the merged My Studio dashboard and separate Site Studio.
- Verify site creation, template selection, import and private draft flows.
- Reconcile the Page, Portfolio and CV editors.
- Verify preview, visibility, publishing, settings, translations, domains and billing.
- Reconcile PageForge AI, Studio Chat and Template Library.
- Verify editor Preview, Sections and Edit states on mobile.
- Preserve product interface translations in `@shared/i18n`.

#### User Websites and Templates

- Reconcile canonical Website Pages.
- Verify template page sets, artwork, navigation and real destinations.
- Prioritize Portfolio, Olive & Ember, Fieldnotes, Wild Grove, Mellow and Tallyboard.
- Resolve page-set mismatches, the Wild Grove product-detail thumbnail and placeholder links.
- Preserve template branding, authored copy, typography and theme preferences.
- Preserve stable template and section registry IDs.
- Reuse approved shared components and sections.
- Verify Visitor Chat uses only permitted published content.

#### User Applications

- Reconcile Management, Tasks, Productivity, Boards, Calendar, Fitness, Nutrition, Jobs and Assistant designs.
- Define installed app-page contracts, slugs, owner access, public audience and release state.
- Verify which capabilities are implemented, missing or unsupported before enabling them.
- Preserve approved Fitness behavior.
- Keep connected sources and private records private.
- Limit public demos to sample data and explicitly approved content.
- Verify calendar consent, keyboard task completion and accessible board moves.
- Separate public job listings from private application tracking.

### P2.9 — Verify responsive behavior and accessibility

- Verify relevant 320, 390, 768, 1024 and 1440 px layouts.
- Verify desktop, tablet and mobile navigation.
- Verify English and Turkish content and long labels.
- Verify Light and Dark, including Platform Dark where specified. Verify the selected palette on independently branded templates.
- Verify normal text contrast of at least 4.5:1 where applicable.
- Verify keyboard navigation, focus, accessible names and 200% zoom.
- Verify reduced motion and animation behavior.
- Verify loading, empty, error, disabled, retry and recovery states.
- Run Storybook component and browser interaction checks.
- Verify affected apps for visual and behavioral regressions.

### P2.10 — Complete product, performance and release verification

#### PageForge release path

Existing private workspaces live at `/studio/sites/{siteId}`, with public sites at `/{handle}`.

- Replay signed-in blank, template, AI and supported import journeys.
- Verify first save produces a private draft.
- Confirm the first public address is selected during publication.
- Verify duplicate submissions, owner isolation, autosave conflicts, unsafe media, reserved handles and rollback.
- Verify real snapshot publication and republication on an approved preview deployment.
- Check draft versus public release isolation.
- Keep menu inclusion separate from public visibility.
- Check localized navigation, aliases, legacy redirects, sitemap and robots.
- Record database migration status independently for repository, local, CI and hosted environments.
- Verify desktop and phone flows with at least two accounts.

Start with `apps/my-dev-studio/app/studio/sites/actions.ts` and `apps/my-dev-studio/uitests/e2e/studio/pageforge/`.

#### Performance and migrated actions

- Verify signed-out and wrong-owner requests, stale saves, duplicate mutations and upload limits.
- Refresh stale billing browser tests.
- Preserve transport-specific routes for downloads, abortable operations, callbacks, webhooks, cron and applicable `keepalive` requests.
- Measure cold and warm TTFB, LCP, transferred JavaScript and key server requests.
- Verify inactive editor controls remain lazy.
- Establish deterministic signed-in browser fixtures and account isolation.
- Verify CI reliability before increasing concurrency.
- Record comparable performance measurements and actual environment details.

#### Job Hunter import rollout

- Verify signed-in paste, preview, confirm and re-import journeys.
- Cover empty reports, the five/six-item boundary, malicious URLs, duplicates and account isolation.
- Confirm imported results remain unverified and unscored and generate no notifications or applications.
- Verify `20261121033000_chatgpt_job_import_reports.sql` at applicable migration stages.
- Verify the hosted rate-limit dependency and feature gate.

Reference `docs/testing/manual/chatgpt-job-import.md`.

#### Final engineering verification

- Run applicable repository checks, including `pnpm check`.
- Run focused unit and integration tests.
- Run affected Storybook and Playwright checks.
- Verify shared package and affected application builds.
- Regenerate and validate catalogs where required.
- Review package exports, architecture and documentation. Update the [manual testing guide and its index](../../docs/testing/manual-testing.md#index) for new or changed features.
- Record actual commands, results, blockers and skipped checks.
- Obtain approval before any deployment or publication.

## Mezatonline proposals

Mezatonline shared UI proposals enter the MyDevStudio release only when explicitly prioritized.

Reuse approved generic Banner, StatusIndicator, Lightbox, CardGroup, PageHeader and Card improvements where compatible.

Keep auction-specific UI and business behavior in Mezatonline. Verify backward-compatible defaults, localization and accessibility.

## Code Connect

Use current canonical Figma masters, source-owned React exports, approved properties and verified Storybook stories. The current checkout uses these independent selections.

| Configuration | Selection |
| --- | --- |
| `figma.config.json` | Custom component mappings under `packages/ui/src/**/*.figma.ts`, excluding shadcn mappings |
| `figma.shadcn.config.json` | `packages/ui/src/**/*.shadcn.figma.ts` |

Recheck these globs if either configuration changes. Keep their matches disjoint and verify there are no duplicate targets across configurations.

Keep each template next to the React source named in its `// source=` metadata. Preserve valid component IDs, React labels, source links and snippet behavior.

### P3.1 — Establish final mapping inventory

- Inventory approved reusable Figma component masters and sets.
- Inventory eligible unique React public exports.
- Resolve final component ownership and import paths.
- Identify existing, missing, obsolete and duplicate mappings.
- Compare finalized properties, slots and variants.
- Confirm publication eligibility and accessible source revisions.
- Exclude archived alternatives, decorative assets, arbitrary page frames and nonvisual utilities.
- Record blocked components without creating speculative mappings.

Use the approved ready record and verified React contract for each folder.

### P3.2 — Reconcile existing mappings

- Review existing mapping files against finalized React paths.
- Update obsolete imports and component names.
- Reconcile mappings affected by Typography and other category migrations.
- Reconcile generalized homepage and page components.
- Verify Button, StudioButton and CTABlock pilot mappings.
- Verify determinate Progress mapping and variant behavior.
- Preserve stable Figma component IDs and keys.
- Remove duplicate or obsolete records only after checking their consumers.

### P3.3 — Create missing mappings

Work in Figma ownership order:

1. Core and Typography.
2. Actions and Cards.
3. Forms and Overlays.
4. Feedback and Layout.
5. Planning and Socials.
6. Editors, Displays and Navigation.
7. Chat and Customizers.
8. Reusable Sections.

- Create mappings for approved missing UI components.
- Connect reusable generic components rather than homepage-specific wrappers.
- Connect newly implemented component families.
- Connect eligible reusable section masters.
- Keep custom and shadcn contracts separate.
- Connect page-derived patterns through their independently reusable component masters and React contracts.

### P3.4 — Map properties and variants

- Map meaningful Figma variant values to supported React props.
- Map text and boolean properties.
- Map supported nested component swaps and slots.
- Verify defaults, optional properties and fallback behavior.
- Verify responsive and theme-dependent variants where relevant.
- Verify snippets use actual public component exports.
- Require one reviewed record per canonical node and React label unless a non-conflicting variant split is justified.

Map only properties supported by the verified React contract.

### P3.5 — Validate local mappings

Run the applicable strict parsing commands from the selected checkout using the installed CLI:

```sh
pnpm exec figma connect parse --config figma.config.json --skip-update-check --exit-on-unreadable-files
pnpm figma:shadcn:parse
```

Verify the installed CLI supports the applicable flags.

- During folder work, select the command for each affected configuration. At release, validate both configurations independently.
- Verify canonical target IDs and React labels.
- Check duplicate targets and variant collisions.
- Verify reported source paths exist.
- Verify public named imports resolve.
- Inspect generated snippets for meaningful variants.
- Validate JSX fixtures and supported prop values.
- Run applicable typecheck and focused Storybook checks.
- Keep parser output temporary.
- Record actual validation results.

Record local parsing, authenticated validation and published coverage in their own evidence fields.

### P3.6 — Authenticated dry-run

Use authorized credentials and verify the actual Figma workspace entitlement, seat, permissions and library eligibility.

```sh
pnpm exec figma connect publish --dry-run --config figma.config.json --skip-update-check --exit-on-unreadable-files
pnpm figma:shadcn:check
```

- Verify both intended configurations.
- Verify the exact target library and reviewed source revision.
- Verify masters are accessible and publishable.
- Confirm explicit successful dry-run results.
- Resolve reported mapping errors.
- Keep secrets out of logs and output.
- Record the dry-run outcome against the reviewed source revision and target nodes.

### P3.7 — Publish and verify Dev Mode

Require explicit authorization before publishing or unpublishing Figma libraries or Code Connect mappings.

- Publish the approved pilot first.
- Verify exact component node IDs in Dev Mode.
- Verify component names, React labels, public imports and source links.
- Verify selected snippets and representative variant behavior.
- Expand publication only after successful pilot verification.
- Record the source revision, target IDs and verified published count.
- Stop expansion if published mappings differ from approved contracts.
- Obtain separate approval for any required source push.

CLI references

- [Figma Code Connect documentation](https://developers.figma.com/docs/code-connect/)
- [Figma Code Connect CLI reference](https://developers.figma.com/docs/code-connect/cli-reference/)

**Open DropdownMenu shortcut finding** The [inspected mapping](../../packages/ui/src/core/dropdown-menu.shadcn.figma.ts) emits each main item label and disabled state. When the trailing shortcut is visible, emit the [exported DropdownMenuShortcut](../../packages/ui/src/core/dropdown-menu.tsx) with its authored text. Verify a visible and a hidden shortcut after the [Figma binding repair](2026-12-08-figma-design-review-evidence.md#december-8-2026--dropdown-button-focus-and-catalog-text). This finding comes from local mapping inspection. When the owning folder enters the ready register, verify the repaired snippet under P3.2 and P3.4.

**December 9 Code Connect audit** The [ordered family results](2026-12-09-section-code-connect-audit.md) cover all 15 Section Library tasks. Both local configurations parsed 190 distinct React targets and resolved all 312 named snippet imports. DraftPagePicker now resolves through its public export. DropdownMenu emits the authored shortcut when visible. Heading, Rich Text, Pricing and Plans have verified local snippet repairs. Services has live snippets for all ten static variants.

The Figma request limit stopped 23 of the 56 in-queue live readbacks. Both CLI dry-runs require a Figma access token. The fixes await publication and 32 live section groups still need an approved React match or implementation.

### Coverage reporting

Track independent metrics:

| Metric | Definition |
| --- | --- |
| Eligible Figma masters | Approved reusable components with an independent design contract |
| Eligible React exports | Unique source-owned public components |
| Local mappings | Valid local Code Connect records |
| Verified property coverage | Supported properties and variants with checked snippets |
| Published mappings | Successfully published records |
| Dev Mode verified | Published records with verified Dev Mode readback |
| Blocked | Components awaiting design, implementation or eligibility decisions |

Count each independent React component once across its Figma variants.

## Completion evidence

Record evidence against the stable task ID below. For each family, link the folder readiness and parity record and reuse the canonical source and Figma references when logging mapping results.

`Date | Task ID | Owner | Family or folder | React/Figma evidence | Mapping file | Props/variants | Local parse | Dry-run | Dev Mode | Verdict`

For each check, record the command or procedure, source revision or environment, outcome and any blocker. Leave unverified work open. Record accepted exceptions with their scope and decision.

### Historical baselines

The December 7 review recorded 241 canvas dispositions, 64 mapped V12 references and 47 rendered or played specimens. The 108-board view contained 68 Keep, 38 Improve and two Blocked.

Preserve prior implementation, performance and design review evidence as dated baselines. Pull approved design references from the [Figma Design Library plan](2026-12-08-figma-design-library-plan.md) and review results from the [review evidence log](2026-12-08-figma-design-review-evidence.md).

Historical December 8 local validation used Figma CLI 2.1.1 and strict-parsed:

- 145 custom mappings.
- 24 shadcn mappings.
- 169 distinct target nodes and resolved source paths.

The December 7 audit recorded 387 active masters or sets, 59 archived records, 877 tracked icons and 212 inventory rows awaiting disposition.

These are historical measurements. Refresh relevant denominators and evidence after final library and repository restructuring.

These counts capture local validation. Publication and Dev Mode readback require their own evidence.

## Completion criteria

The approved foundations, components and Section Library folders have current parity evidence, and approved Pages use the verified shared contracts. Product behavior, accessibility, tests and builds pass the applicable checks. Each eligible approved family has a valid mapping or a documented exclusion. Both configurations pass strict local validation and authenticated dry-runs. Authorized publication has Dev Mode readback, and any remaining blockers have explicit acceptance.

## Execution checklist

Record incremental evidence by folder. Check a task when the full applicable scope meets its acceptance criteria.

### React and product

- [ ] **P2.1** Verify the ready folder's [Figma-to-React inventory and baseline](#p21--audit-figma-and-react-parity).
- [ ] **P2.2** Verify [foundations, theme preferences and effects](#p22--synchronize-foundations-themes-and-variables) before dependent components.
- [ ] **P2.3** Implement and verify [folder ownership, exports and compatibility](#p23--align-ui-architecture-with-figma).
- [ ] **P2.4** Reconcile and verify [existing UI components and variants](#p24--reconcile-existing-ui-components).
- [ ] **P2.5** Implement and verify [approved missing components and states](#p25--implement-missing-ui-components).
- [ ] **P2.6** Verify [homepage and shared page-component reuse](#p26--generalize-homepage-and-page-components).
- [ ] **P2.7** Reconcile ready [Section Library folders and consumers](#p27--reconcile-the-section-library).
- [ ] **P2.8** Implement and verify approved [pages, templates and app surfaces](#p28--implement-approved-pages-and-templates) with the verified library.
- [ ] **P2.9** Record [responsive, accessibility and Storybook parity evidence](#p29--verify-responsive-behavior-and-accessibility).
- [ ] **P2.10** Record [product, engineering, performance and release evidence](#p210--complete-product-performance-and-release-verification).

### Mapping and publication

Complete P3.1 through P3.5 for each eligible folder after its React parity checks pass. Keep P3.6 and P3.7 open until authenticated dry-run and authorized Dev Mode readback have been recorded.

- [ ] **P3.1** Verify the folder's [eligible targets, source exports and mapping inventory](#p31--establish-final-mapping-inventory).
- [ ] **P3.2** [Repair verified mapping discrepancies](#p32--reconcile-existing-mappings).
- [ ] **P3.3** [Add eligible missing mappings](#p33--create-missing-mappings).
- [ ] **P3.4** Verify [properties, variants, slots and generated snippets](#p34--map-properties-and-variants).
- [ ] **P3.5** Record [strict local validation](#p35--validate-local-mappings) for both configurations.
- [ ] **P3.6** Record [authenticated dry-runs](#p36--authenticated-dry-run) for both configurations.
- [ ] **P3.7** [Publish with authorization and verify Dev Mode](#p37--publish-and-verify-dev-mode).
