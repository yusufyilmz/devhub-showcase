# MyDevStudio V12 · Sonnet Creative Page Design

> **Status:** Planning only. All checkboxes intentionally start unchecked. A V12 mockup or existing Figma frame is **not** evidence of completion.

## Purpose and source of truth

- **Scope:** All **64 active gallery screens** in the user-supplied `MyDevStudio-Mockups-V12(1).html`. Count and IDs were extracted from the script's screen registry **after** V11 consolidation and V12 additions. V11 removed the duplicate `tools` and `fitness` gallery groups; **Billing** was kept as an account-only screen.
- **V12 reference navigation:** Open the supplied HTML locally and append `?screen=<screen-id>` (or `?preview=<screen-id>` for the isolated interactive view). `?screen=site-calendar-draft`, for example, opens Calendar draft configuration. The HTML has not been copied into this repository.
- **Page ownership:** The page-level design program is **separate from**, but depends on, the [existing section reconciliation plan](2026-12-05-figma-library-reconciliation.md) and its Sonnet/Opus section plans. Do not duplicate section masters as detached page-specific artwork.
- **Creative baseline:** V12 is a **functional/content reference**, not a pixel-perfect mandate. Replace generic layouts with deliberately composed, premium designs that respect the flows, privacy boundaries, and source behavior.
- **Code truth:** Inspect the actual routes, `packages/ui` React components, fixtures and Storybook stories before claiming source parity. The mockup provides visual/behavioral intent but is not proof of running product behavior.
- **Design truth:** Use the [repository design system](../../DESIGN.md), Figma [MyDevStudio UI](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=116-794), [shadcn components](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=4-6598), [icons](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=4-463), and actual linked section masters. Check their current state first.
- **Creative quality bar:** Sonnet [Projects finishing reference](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=324-9042), [Dashboard](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=325-9324), and [Work Experience](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=325-10020). Avoid their repetitive patterns across unrelated pages: match styling to the page purpose.
- **Engineering review bar:** Opus [Timeline handoff](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=311-8026), especially source/fixture parity, variants, review framing and honest verification claims.

**Important distinction:** Published/customer site pages may have distinct palettes and storytelling. MyDevStudio Studio editing chrome must stay consistent with the shared UI system. Reuse section-level components for page content; compose entire pages using shells/navigation/panels rather than rebuilding every card, icon or section.

## Agent handoff and concurrent work

- **Sonnet owns design**: discovery, page architecture, visual direction, premium finishing, linked reusable Figma elements, responsive/theme/locale specimens, and screenshots.
- **GPT/Opus owns review**: compare with approved Sonnet original, inspect semantic variables/components/Auto Layout/text styles, source and fixture alignment, access/privacy logic, focus/motion/responsiveness, targeted final polish.
- Work concurrently on **different screen IDs**. Sonnet advances to the next page while GPT reviews a page marked _Ready for review_. Never edit the same Figma nodes or Markdown checkboxes at the same time.
- Each page is tracked in **two separate role plans**. Checking Sonnet's task does not check GPT's task; both must be approved before marking the page Accepted in the coordinator.
- Frame names: `V12 / <P#> / <screen-id> / Sonnet original`, `V12 / <P#> / <screen-id> / GPT refined`, `V12 / <P#> / <screen-id> / QA`. Preserve older frames. Attach links to the record.
- Handoff packet: V12 screen ID and intent, target Figma node links, precise source path/route, screenshot before/after, components reused/created, new visual decisions, breakpoint & theme evidence, static/prototype/running behavior status, and known issues.
- States: `Not started → Sonnet designing → Ready for GPT review → GPT refining → Approved` or `Returned to Sonnet`. **Only approved** screens count as complete.

## Nonnegotiable V12 product rules

- Six optional site app types: **Calendar, Tasks, Fitness, Board, Assistant, Jobs**. They are pages within any owned site, with per-page visibility/data-source rules, **not** separate Connected Workspace Tools/MyFitness navigation groups.
- **Billing** is the deliberate exception: account-level `/studio/billing`, never a user-created/published site page.
- Owner-linked sources default to **private**. A public page must not surface private calendar, fitness, Trello, tasks, AI chat context or job tracker data unless separately scoped/curated.
- Calendar connected source is **private only**. Calendar public mode requires **curated selected events** and at least one selected event; public menu link is optional. Review shows precisely what publishes. Publication creates a snapshot; later draft edits don't retroactively change the live page.
- Calendar previews distinguish **owner**, **visitor before publishing**, and **published visitor**; use `Europe/Madrid` for the supplied sample's local calendar time.
- Page creation supports blank title-first, template, custom layout, or app-page draft. The approved `create`, `create-apps`, `template`, `layout`, `sections`, `editor` interactive flows are the functional baseline. Visuals may be improved without inventing breaking behavior.
- Published site examples remain independent brands, not forced into the studio chrome. Public CV download, visitor chat, translations, collection routing and sign-in gates must remain recognizable.

## Page-level definition of done

- [ ] Verify the actual screen ID, route, V12 content, current React source, and Figma/Storybook references before design.
- [ ] Create distinctive, thoughtful composition using existing **SectionFrame/SectionHeading**, cards, buttons, forms, icons, menus, theme tokens and section masters where available; record any deliberate new component.
- [ ] Produce **1440 and 375** Figma specimens; add **768** when layout or interaction meaningfully changes. Cover light/dark and Copper when relevant; localize Turkish where relevant.
- [ ] Visual-polish pass: hierarchy, background, media/illustration quality, spacing, surface depth, shadows and interaction language. Avoid design-by-generic-cards.
- [ ] Specify hover, focus, selected, loading, empty, error, disabled, privacy, and published/draft states **where applicable**, plus meaningful animations/transitions and reduced motion. Do not claim static Figma renders verify interaction.
- [ ] Native editable components/instances, correct Auto Layout, semantic variable bindings, named text styles and sensible component properties; verify contrast, keyboard semantics and touch targets.
- [ ] Capture before/after screenshots; visually audit mobile secondary text, clipping, overlays and navigation; distinguish **static state**, **Figma prototype**, and **verified running renderer**.
- [ ] GPT review approved without lowering Sonnet's creative quality; link final Figma nodes and any source/Storybook evidence.

---

## Sonnet mandate: create, do not mechanically reproduce

- [ ] Read the V12 reference and existing sections/approved masters before each group. Preserve functional behavior but feel free to improve composition significantly.
- [ ] Establish a coherent creative direction for each context: **marketing**, **Studio**, **customer site**, **site app page**. Use different content-dependent surfaces and avoid repetitive three-card layouts.
- [ ] Create a **first polished 1440 specimen** for each page (or consistent shared shell) before spending effort on breakpoints and large variant matrices.
- [ ] Reuse existing Figma icons, SectionHeading, SectionFrame, cards, buttons, form controls and section families as _linked instances_. Create new native components only where repeated page-level patterns are genuinely new.
- [ ] Apply Premium Finishing Pass: artwork/media, hierarchy, suitable backgrounds, subtle shadows/depth, borders, hover/focus/selected cues, motion guidance and theme polish.
- [ ] Deliver 375 and 768 where relevant, Light/Dark/Copper where meaningful, English/Turkish where required; inspect every 375 px secondary label.
- [ ] Preserve the V12 original and prior approved designs. Work in a labeled Sonnet area, never over the only copy of a design.
- [ ] Attach screen IDs, source path/Storybook fixture references, Figma node URL, screenshot and interaction assumptions. Mark actions as static/prototype/running appropriately.

## Plan 0 · Preparatory design system work

- [ ] Review V12 approved creator/editor as baseline interaction references.
- [ ] Inspect current Figma MyDevStudio UI, shadcn library, icons and section masters.
- [ ] Assemble linked page-shell/navigation/master recipes for marketing, Studio, public site and site app pages.
- [ ] Define reusable cards/preview surfaces with unique visual identities, rather than one card pattern everywhere.
- [ ] Design one representative marketing page, one published site page, one Studio page and one private app page at 1440/375 before batch production.

## P1 · Marketing and access (5 screens)

- [ ] **`home` · MyDevStudio home** — V12 `?screen=home`. **Creative brief:** High-impact MyDevStudio storytelling: PageForge, Portfolio Builder and MyFitness, confident typographic rhythm; explore a refined carousel for “Different ideas. Different worlds.” **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`home-tr` · MyDevStudio home · Türkçe** — V12 `?screen=home-tr`. **Creative brief:** Localized Turkish campaign with long-copy wraps, culturally appropriate typography, and equivalent CTAs. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`examples` · Published examples** — V12 `?screen=examples`. **Creative brief:** Editorial/bento gallery of published sites, category chips, rich previews, and a clear “start from this” journey. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`login` · Sign in and resume** — V12 `?screen=login`. **Creative brief:** Premium but trustworthy authentication: compact Google entry, return-to-draft context, sensible theme control. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`private` · Private or unavailable page** — V12 `?screen=private`. **Creative brief:** Privacy-first unavailable/sign-in state; no site contents leaked, actionable owner and visitor routes. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **P1 handoff gate:** visually review all 5 original specimens, record theme/breakpoint coverage and source assumptions, then mark the batch _Ready for GPT review_.

## P2 · Published site examples and customer pages (14 screens)

Distinct customer-site brands are intentional. Shared PageForge components may be themed, but do not transplant Studio chrome into published websites.

- [ ] **`site-home` · Restaurant home** — V12 `?screen=site-home`. **Creative brief:** Restaurant homepage with food-led hero, distinctive atmosphere, menu highlights, reservations/contact CTA only where supported. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`about` · Restaurant about** — V12 `?screen=about`. **Creative brief:** Restaurant story page with rich photography, editorial copy, location and hours compositions. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`about-tr` · Restaurant about · Türkçe** — V12 `?screen=about-tr`. **Creative brief:** Turkish editorial translation preserving site identity and correct navigation. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`pricing` · Pricing** — V12 `?screen=pricing`. **Creative brief:** Conversion-oriented pricing comparison with sensible hierarchy, featured tier and owner-defined CTA. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`menu` · Restaurant menu** — V12 `?screen=menu`. **Creative brief:** Appetizing categorized menu, clear prices/dietary metadata, readable mobile grouping. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`product` · Product detail** — V12 `?screen=product`. **Creative brief:** Split product hero with gallery, details, trust signals and actionable purchase/interest controls appropriate to sample. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`collection` · Published collection** — V12 `?screen=collection`. **Creative brief:** Curated collection index with media-rich entries, filters only if supported, clear route continuity. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`collection-item` · Collection entry** — V12 `?screen=collection-item`. **Creative brief:** Focused collection detail with strong imagery, metadata, back-to-collection context. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`portfolio` · Personal portfolio** — V12 `?screen=portfolio`. **Creative brief:** Professional portfolio landing using approved Projects/Experience/Skills/Testimonials/CTA section masters. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`blog-home` · Blog template · Fieldnotes** — V12 `?screen=blog-home`. **Creative brief:** Distinct Fieldnotes editorial style, feature story, rhythm of articles and browse categories. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`ecommerce-home` · Ecommerce template · Wild Grove** — V12 `?screen=ecommerce-home`. **Creative brief:** Distinct Wild Grove retail identity, product photography, category discovery and sample cart affordance. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`services-home` · Services template · Studio Mellow** — V12 `?screen=services-home`. **Creative brief:** Distinct Studio Mellow services identity, service cards, client trust, inquiry CTA and editorial layout. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`cv` · Public CV** — V12 `?screen=cv`. **Creative brief:** Elegant browser-visible CV preview and honest PDF download affordance, without confusing public/editor states. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`visitor-chat` · Visitor chat** — V12 `?screen=visitor-chat`. **Creative brief:** Welcoming, clearly scoped visitor-assistant UI with consent/help and no private account content. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **P2 handoff gate:** visually review all 14 original specimens, record theme/breakpoint coverage and source assumptions, then mark the batch _Ready for GPT review_.

## P3 · Studio and page creation (9 screens)

`create`, `create-apps`, `template`, `layout`, `sections` are approved interactive reference journeys. Preserve their interactions even if the visuals are substantially improved.

- [ ] **`studio` · Account Studio** — V12 `?screen=studio`. **Creative brief:** Account-level workspace overview with site-switching, recent activity and action hierarchy. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`sites` · Sites** — V12 `?screen=sites`. **Creative brief:** Site grid/list with ownership, visibility, draft/live state and one unmistakable create action. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`site-studio` · Site Studio · Pages** — V12 `?screen=site-studio`. **Creative brief:** Site-scoped page directory, current releases, visibility and an inviting app-page management entry. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`create` · Create page** — V12 `?screen=create`. **Creative brief:** Preserve approved title-first creation flow; polish its minimal layout, focus, optional branching. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`create-apps` · Create page · Use an app** — V12 `?screen=create-apps`. **Creative brief:** Add-app path with six equal-quality choices, helpful icons and accessible selected states. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`template` · Choose a template** — V12 `?screen=template`. **Creative brief:** Rich template selection with filters, thumbnails, use cases and a distinctive primary choice. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`layout` · Choose a custom layout** — V12 `?screen=layout`. **Creative brief:** Single-column/Split/Cover illustrated choices with descriptive composition previews. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`sections` · Choose starting sections** — V12 `?screen=sections`. **Creative brief:** Starting-section picker with informative previews, variant controls and clear inclusion states. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`handle` · Choose a public handle** — V12 `?screen=handle`. **Creative brief:** Public address decision with confidence-building URL preview, availability feedback and privacy context. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **P3 handoff gate:** visually review all 9 original specimens, record theme/breakpoint coverage and source assumptions, then mark the batch _Ready for GPT review_.

## P4 · Editing, settings and publishing (14 screens)

- [ ] **`editor` · PageForge editor** — V12 `?screen=editor`. **Creative brief:** PageForge workspace/editor: persistent canvas/inspector hierarchy, section visibility/layout controls, bottom save/revision state. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`preview` · Private page preview** — V12 `?screen=preview`. **Creative brief:** Owner-only page preview with trustworthy desktop/tablet/phone toggle and private badge. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`visibility` · Page visibility** — V12 `?screen=visibility`. **Creative brief:** Before/after visibility clarity with explicit draft vs currently published status. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`release` · Review and publish** — V12 `?screen=release`. **Creative brief:** Impact-focused release review, affected page list, audience, destination and irreversible-change warning. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`settings` · Site settings** — V12 `?screen=settings`. **Creative brief:** Site identity/theme, homepage, language, navigation; grouped controls and useful preview. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`translations` · Page translations** — V12 `?screen=translations`. **Creative brief:** English/Turkish translation status, source/target parity, missing content, review and release readiness. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`domains` · Domains and aliases** — V12 `?screen=domains`. **Creative brief:** Canonical address, verified custom domains, aliases, DNS feedback, status and error handling. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`collections` · Manage collections** — V12 `?screen=collections`. **Creative brief:** Collection entries with sorting, publish state, item detail, path previews. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`template-library` · Template library** — V12 `?screen=template-library`. **Creative brief:** Template discovery with media-led catalog, filtering, preview and start actions. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`import` · Import to PageForge** — V12 `?screen=import`. **Creative brief:** Structured import preview that distinguishes existing vs new pages/sections and destructive changes. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`pageforge-ai` · PageForge Assistant** — V12 `?screen=pageforge-ai`. **Creative brief:** AI proposal approval workspace with diff/preview, editability and no implicit publishing. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`portfolio-editor` · Portfolio editor** — V12 `?screen=portfolio-editor`. **Creative brief:** User-friendly visibility/layout inspector (as approved screenshot), sortable sections, variants and live preview. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`cv-editor` · CV editor** — V12 `?screen=cv-editor`. **Creative brief:** CV language/version/source and public visibility, document preview and publication controls. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`homepage-choice` · Personal homepage choice** — V12 `?screen=homepage-choice`. **Creative brief:** Clear decision between current portfolio homepage and PageForge homepage with route preview and consequences. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **P4 handoff gate:** visually review all 14 original specimens, record theme/breakpoint coverage and source assumptions, then mark the batch _Ready for GPT review_.

## P5 · Composable site app pages (21 screens)

The six app types share a site-page shell. Connected live data starts private; public variants are curated/demo only. Calendar drafts and releases remain separate.

- [ ] **`site-app-library` · Add app page** — V12 `?screen=site-app-library`. **Creative brief:** Six app-page tiles (Tasks/Fitness/Calendar/Board/Assistant/Jobs) with realistic preview, private-draft default. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`site-app-settings` · Manage app pages** — V12 `?screen=site-app-settings`. **Creative brief:** Installed app pages with draft/live visibility, source mode, navigation and per-page audience controls. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`site-tasks` · Tasks · Today** — V12 `?screen=site-tasks`. **Creative brief:** Time-ordered tasks and completion, quick add, priority but restrained controls. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`site-tasks-week` · Tasks · Week** — V12 `?screen=site-tasks-week`. **Creative brief:** Week planner with grouped tasks, overdue/done states and narrow-screen agenda fallback. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`site-fitness` · Fitness · Today** — V12 `?screen=site-fitness`. **Creative brief:** Touch-first daily fitness agenda: workout, meals, water and task completion; no unrelated workspace chrome. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`site-fitness-week` · Fitness · Week** — V12 `?screen=site-fitness-week`. **Creative brief:** Seven-day fitness/nutrition view with smooth switch to mobile agenda. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`site-workout` · Workout detail** — V12 `?screen=site-workout`. **Creative brief:** Exercise/set/reps hierarchy, completion states, notes and safe navigation to plan. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`site-meal` · Meal detail** — V12 `?screen=site-meal`. **Creative brief:** Meal breakdown with portions, timing, ingredients and completion state. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`site-reminders` · Fitness reminders** — V12 `?screen=site-reminders`. **Creative brief:** Device permission and private reminder settings with trustworthy off/denied/allowed states. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`site-fitness-demo` · Public Fitness example** — V12 `?screen=site-fitness-demo`. **Creative brief:** Public-safe example with sample data, clear demo label and no personal records. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`site-calendar` · Calendar · Owner view** — V12 `?screen=site-calendar`. **Creative brief:** Owner connected/curated calendar with week and agenda views, privacy indicators, publish entry. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`site-calendar-draft` · Calendar · Configure draft** — V12 `?screen=site-calendar-draft`. **Creative brief:** Calendar configure draft: title, slug, connected vs curated, public/private, event selection, venue and menu choices. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`site-calendar-visitor` · Calendar · Preview as visitor** — V12 `?screen=site-calendar-visitor`. **Creative brief:** True visitor-mode preview, including public curated events or the private sign-in gate. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`site-calendar-review` · Calendar · Review and publish** — V12 `?screen=site-calendar-review`. **Creative brief:** Pre-publish proof sheet with exact audience, selected events, venue/menu settings and destination URL. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`site-calendar-published` · Calendar · Published page** — V12 `?screen=site-calendar-published`. **Creative brief:** Published snapshot view clearly distinct from draft, with public week/agenda presentation. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`site-app-draft` · App page · Configure draft** — V12 `?screen=site-app-draft`. **Creative brief:** Reusable configurable app-page draft for non-calendar types, including Board provider choice. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`site-boards` · Boards directory** — V12 `?screen=site-boards`. **Creative brief:** Compact board library with workspace versus Trello origin clarity and access scope. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`site-board` · Kanban board** — V12 `?screen=site-board`. **Creative brief:** Usable Kanban layout: columns/cards/status, provider label, private visibility and mobile horizontal behavior. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`site-access` · Private page sign-in gate** — V12 `?screen=site-access`. **Creative brief:** Generic platform sign-in gate, not a user-authored login; no protected data revealed. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`site-assistant` · Assistant · Chat page** — V12 `?screen=site-assistant`. **Creative brief:** Site-scoped assistant with context disclosure, conversation state and clearly private/live vs curated public modes. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **`site-jobs` · Jobs · Tracker & listings** — V12 `?screen=site-jobs`. **Creative brief:** Private job tracker versus curated published listings, elegant list/detail and explicit privacy boundaries. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **P5 handoff gate:** visually review all 21 original specimens, record theme/breakpoint coverage and source assumptions, then mark the batch _Ready for GPT review_.

## P6 · Account-wide billing (1 screens)

- [ ] **`billing` · Billing** — V12 `?screen=billing`. **Creative brief:** Account-wide billing (not site page): plan, invoices, payment method and cautious account actions. **Handoff:** Figma original node + desktop/mobile screenshots + reused components.
- [ ] **P6 handoff gate:** visually review all 1 original specimens, record theme/breakpoint coverage and source assumptions, then mark the batch _Ready for GPT review_.

## Plan 7 · Design-wide acceptance

- [ ] Review 64 screens for one cohesive MyDevStudio product system **without flattening distinct public brands**.
- [ ] Review every page as part of a user journey, not isolated decorative panels.
- [ ] Compare 375 vs 1440; eliminate clipped copy, overcrowding, redundant headers and undifferentiated cards.
- [ ] Confirm public/private data boundaries are communicated clearly and gracefully.
- [ ] Check Sonnet output against creative benchmarks; redesign any screen that fails before submitting.
- [ ] Hand off all remaining screens with exact Figma link, V12 ID, source/fixture link, and honest status.
- [ ] Accept GPT feedback only if it preserves or measurably improves approved visual quality.

## Paste into Sonnet

```text
Use mydevstudio-design-director and .agents/plans/2026-12-05-figma-v12-pages-sonnet-design.md.
Continue from the first unchecked V12 screen. First inspect its original ?screen=<id> mockup, current React route,
available Figma components, and existing section masters. The mockup is a product/interaction reference, not a visual ceiling.
Create a premium, distinctive page with linked components, purposeful depth, real imagery/iconography where needed,
1440/375 responsive layouts and meaningful themes. Preserve approved creation/publishing flows and private/public guards.
Finish one 1440 specimen before expanding variants. Capture screenshots and the Figma node link,
label original and proposal clearly, and mark the page ready for GPT review. Do not edit GPT review frames.
```

## Sonnet log (2026-12-05)

Rules from the user: pages and templates only; use linked instances; do not edit, detach or rename section masters; preserve implemented header, footer and Studio Chat. **React parity and final Code Connect verification: PENDING.**

Ownership to avoid collisions: Sonnet creates frames only on Figma page `pages` (`103:314`) named `V12 / <P#> / <screen-id> / …`. Library components and `Sections` masters are read-only for this program.

### Plan 0 findings (partial)

- Mockup used: `~/Downloads/MyDevStudio-Mockups-V12.html` (identical to the `V12 2` copy).
- Whole-section masters available: Services `262:6256`, FAQ `421:4919`, Pricing `421:5000`, Gallery Grid `421:5031`.
- No Figma header master. Page `header and footer` holds footer code layers with no current preview.
- Services master shows two items only.

### home — in progress (not ready for review)

- Frames: 1440 `422:4815`, 375 `422:5151`. Baseline: live `https://mydevstudio.vercel.app/` (light).
- Instances: CTABlock, SectionHeading, Project card `318:8692`, Card, FAQ master.
- Labelled slots, not redrawn: HomeHeader, assistant composer, theme lab and section library, HomeFooter, Studio Chat.
- Change from live: FAQ is a split section with 3 questions instead of one long column. Live has 14; where the rest go is undecided.
- Open: hero has no product visual and is weaker than live; library artwork stands in for site previews; services-item and FAQ copy shortened; 768, Dark, Copper, Turkish (`home-tr`) not done.

### P1 progress (2026-12-05, second pass) — none ready for review yet

| Screen | 1440 | 375 | Notes |
| --- | --- | --- | --- |
| home | `422:4815` | `422:5151` | Hero now has an editor preview built from instances, on the Background library component. |
| home-tr | `424:978` | `424:1038` | Copy from `packages/i18n` Turkish messages where it exists, otherwise written by Sonnet. Slot labels and artwork text stay English. |
| examples | `424:1573` | `424:1863` | Filter chips, six project cards. |

- `examples` has no app route (`/portfolios/examples/[slug]` only). The index page, filters, and Blog/Shop/Services examples come from the mockup and are not implemented.
- Library issue (not edited): `SectionHeading` can keep default text after its text properties are set; page instances were overridden on the text layers.
- Verify with in-file `node.screenshot()`; the server screenshot tool returned stale renders.
- Not done: 768, Dark, Copper; `login`, `private`.

### P1 progress (2026-12-05, third pass)

| Screen | 1440 | 375 | Notes |
| --- | --- | --- | --- |
| login | `426:1705` | `426:1768` | Follows the live page (Google plus email and password), not the Google-only mockup. Local theme toggle, error and disabled states not drawn. |
| private | `426:1821` | `426:1852` | Mockup copy. Not matched to the app's NotFound view, which offers Go home and Go back. |

All five P1 screens now have 1440 and 375 first drafts. None is checked off: 768, Dark, Copper, states and in-journey review are open. Aurora on these pages is the `MyDevStudio / Background` component. React parity and Code Connect: PENDING.

### P2 first drafts (2026-12-05) — 14/14 drawn at 1440 and 375, none checked off

site-home `430:6221`/`430:6400`; about `432:2021`/`432:2125`; about-tr `432:2228`/`432:2330`; pricing `432:2433`/`432:2497`; menu `432:2563`/`432:2658`; product `432:2757`/`432:2834`; collection `432:2911`/`432:3066`; collection-item `432:3210`/`432:3302`; portfolio `432:3390`/`432:3574`; blog-home `432:3747`/`432:3954`; ecommerce-home `432:4163`/`432:4411`; services-home `432:4661`/`432:4800`; cv `432:4933`/`432:4973`; visitor-chat `432:5013`/`432:5070`.

- Brand looks use `Palette Pilot` modes on the page frame (Copper restaurant, Sand editorial/pantry, Emerald shop, Violet services, Slate CV).
- All imagery is library artwork standing in for photographs. Published header and footer are labelled slots.
- Copy follows the mockup; some of it is shortened and some added for headings. Menu, pricing, chat and CV are built from Card, TextArea and text, not section masters.
- Screenshot-checked: about 11 screens at one size; the rest not viewed. 768, Dark, states, serif brands not done. React parity and Code Connect: PENDING.

### Direction and full draft set (2026-12-05)

- All 64 screen IDs now have 1440 and 375 drafts on `pages` `103:314`, one horizontal row per batch (user request). None is checked off.
- Approved direction (user): the thing being worked on is the page. Sites shown as windows in their own palette, two-tone status headline, a numbered "needs you" queue, soft illustrations, no card grids. Reference `460:5726` / `460:5906` (studio). The earlier card dashboard was rejected.
- Applied to: studio, sites, site-studio, editor, preview, visibility, release (`463:*`) and all 21 P5 app pages (`464:*`, row at y≈15680).
- Still in the plain first-draft style: create, create-apps, template, layout, sections, handle, settings, translations, domains, collections, template-library, import, pageforge-ai, portfolio-editor, cv-editor, homepage-choice, billing, login, private.
- Superseded drafts are on the Trash page.
- Windows, illustrations, lists and boards are page-local frames; buttons, badges, chips, inputs, switches, checkboxes and Background are library instances. Section masters untouched.
- App-page content is sample content. Product rules followed from this plan (private by default, curated public calendar, snapshot publish); not verified against React.
- Open: 768, Dark, Copper/Turkish variants, most states, per-screen visual review (only a sample was viewed). React parity and Code Connect: PENDING.

### Canvas layout and user-requested edits (2026-12-05)

- `pages` `103:314` is now one row per screen (all variants, all authors, side by side) with a row label. **Place any new variant at the end of its screen's row.** Positions changed for other agents' frames too; their content did not.
- `site-fitness / GPT Work original` `444:4798` is the keeper (user likes it). Edited on request only: desktop date strip `453:5440` and phone date controls `453:5192` (backups `469:11045`, `469:11089` on Trash). Dark, 768 and Turkish variants still have the old strip. Sonnet will not redraw site-fitness.
- Fitness states shown as a phone storyboard `469:11713`, built from clones of the originals; the original states board `446:5109` is unchanged.
- Studio Chat: original `466:10136` unchanged; Sonnet light desktop `469:11354`, phone dark `469:11471`, phone light `469:11588` (hand-converted copies, not library components).

### home — revised after user review (2026-12-05)

User direction: keep the live hero orbit and fill its empty centre; no preview card in the hero; keep live "Different work" masonry; keep "Different ideas" from the Sonnet version with final touches; keep the live FAQ with numbered, shadowed items; keep and lightly improve "Your next website starts here"; the three plain product cards were rejected; consider mezatonline-style image category cards.

- New: 1440 `478:10146`, 375 `478:10235` (`home / Sonnet revised`). Alternative "Different work" as image cards: `479:10942`. Earlier versions kept until the user approves.
- Instances: SectionHeading, StudioButton, Project card, Chip, Badge, FAQ item `356:13324` (13 questions), CTABlock, Background. Orbit, masonry cards and orbit echo on the CTA are page-local frames.
- Imagery: the user rejected the unrelated stand-in photos. All images are now captures of the live product (2026-12-05): the five homepage site previews in "Different ideas" (featured + 2x2), a "yn." monogram in the hero centre, and in the image-card alternative the services preview, example portfolio `maya-chen`, theme lab, section library, assistant composer and public MyFitness demo. No mezatonline photo is used. Captures are static images in Figma; in code these are live components.
- Observed while capturing, not verified in a normal browser: `myfitnessstudio.vercel.app/preview` at 1440x900 rendered the daily agenda row collapsed into vertical text, oversized Previous/Next and near-invisible figures.
- Removed on user request from Opus's home frames (moved to Trash): hero editor preview, 1440 `464:8782` and 375 `464:9102`.
- FAQ: only the open answer is full copy; hidden answers are shortened in Figma. Use `packages/i18n` for build.
- React gaps: orbit centre and satellite labels are new (`HomeHeroOrbit` renders rings and dots only); CTA orbit echo is new.
- Not done: Turkish version of the revision, 768, Dark; header, footer, assistant composer, theme lab and section library remain labelled slots.

### home "Different worlds" — user-chosen design (2026-12-05)

- User preferred the section in Opus review `464:8794`: featured card fixed on top, the cards below sliding slowly as a carousel. Cloned into Sonnet revised 1440 `478:10146` (section `497:15091`) and 375 `478:10235` (`497:15384`); Opus's frames unchanged. Replaces the live-preview capture version (Trash).
- Carousel masters (page-local, not library): desktop `497:13522`, phone `497:15053`; 5 variants, After delay 2.5 s, Smart Animate 1.6 s, loops; arrows wired. Playback NOT run or verified.
- Artwork for Shop and Services built from `apps/my-dev-studio/public/examples/*.svg`: `497:11991`, `497:12004`.
- Open: restaurant card still shows the Atlas app graphic (`restaurant-dish.svg` is available); build needs pause on hover/focus and reduced-motion.
- A `home / GPT proposal` pair also exists in the same row (`494:10894`, `494:11134`).

### Studio screens alignment (2026-12-05, user review of `463:5999` / `463:6017`)

- Rule: site windows shown side by side share one frame (1px `border`, `shadow/lg`, equal height; `shadow/xl` is reserved for overlays, see the elevation rule in the Opus review plan). State is shown by badges, not by a thicker border.
- Side lists are panels in the same chrome as the windows and align with them top and bottom ("Needs you", "Next release", "In this release"). Added content (summary counts, pre-publish checklist) is sample data.
- Applied to studio, sites, site-studio, release, visibility. Backups `BEFORE alignment · …` on Trash.
- Also applied (same day) to editor, preview and the P5 app pages: side-by-side columns become matching panels or windows of equal height; task and calendar columns share one border and height, the current one marked by fill and label colour. `site-fitness` left out (GPT's version is the keeper).
