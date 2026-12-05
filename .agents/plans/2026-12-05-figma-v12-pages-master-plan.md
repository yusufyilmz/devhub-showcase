# MyDevStudio V12 · Figma Pages Program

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

## Plan 0 · Foundation and source reconciliation

- [ ] Confirm V12 HTML reference version and the full 64-screen inventory below.
- [ ] Inspect existing Figma components, icons, sections, themes, typography and approved premium examples; note missing reusable primitives.
- [ ] Inspect current React routes/Storybook fixtures; record whether each V12 screen is present, partial, mock-only or absent in runtime.
- [ ] Agree screen-to-page/variant hierarchy, ownership and section composition rules. Do not create 64 unrelated shells.
- [ ] Create the two role-specific review areas, master naming conventions and separate progress checkpoints.
- [ ] Capture baseline V12 screenshots for representative desktop/mobile screens, including approved creator and Calendar flows.

## Plans 1–6 · All V12 screens (coordinator acceptance)

Every screen starts unchecked, including those with existing Figma proposals. Check **only after Sonnet and GPT both finish** and the evidence packet is linked.

### P1 · Marketing and access (5 screens)

- [ ] **`home` · MyDevStudio home** — reference `?screen=home`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`home-tr` · MyDevStudio home · Türkçe** — reference `?screen=home-tr`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`examples` · Published examples** — reference `?screen=examples`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`login` · Sign in and resume** — reference `?screen=login`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`private` · Private or unavailable page** — reference `?screen=private`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.

### P2 · Published site examples and customer pages (14 screens)

- [ ] **`site-home` · Restaurant home** — reference `?screen=site-home`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`about` · Restaurant about** — reference `?screen=about`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`about-tr` · Restaurant about · Türkçe** — reference `?screen=about-tr`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`pricing` · Pricing** — reference `?screen=pricing`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`menu` · Restaurant menu** — reference `?screen=menu`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`product` · Product detail** — reference `?screen=product`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`collection` · Published collection** — reference `?screen=collection`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`collection-item` · Collection entry** — reference `?screen=collection-item`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`portfolio` · Personal portfolio** — reference `?screen=portfolio`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`blog-home` · Blog template · Fieldnotes** — reference `?screen=blog-home`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`ecommerce-home` · Ecommerce template · Wild Grove** — reference `?screen=ecommerce-home`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`services-home` · Services template · Studio Mellow** — reference `?screen=services-home`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`cv` · Public CV** — reference `?screen=cv`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`visitor-chat` · Visitor chat** — reference `?screen=visitor-chat`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.

### P3 · Studio and page creation (9 screens)

- [ ] **`studio` · Account Studio** — reference `?screen=studio`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`sites` · Sites** — reference `?screen=sites`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`site-studio` · Site Studio · Pages** — reference `?screen=site-studio`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`create` · Create page** — reference `?screen=create`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`create-apps` · Create page · Use an app** — reference `?screen=create-apps`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`template` · Choose a template** — reference `?screen=template`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`layout` · Choose a custom layout** — reference `?screen=layout`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`sections` · Choose starting sections** — reference `?screen=sections`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`handle` · Choose a public handle** — reference `?screen=handle`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.

### P4 · Editing, settings and publishing (14 screens)

- [ ] **`editor` · PageForge editor** — reference `?screen=editor`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`preview` · Private page preview** — reference `?screen=preview`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`visibility` · Page visibility** — reference `?screen=visibility`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`release` · Review and publish** — reference `?screen=release`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`settings` · Site settings** — reference `?screen=settings`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`translations` · Page translations** — reference `?screen=translations`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`domains` · Domains and aliases** — reference `?screen=domains`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`collections` · Manage collections** — reference `?screen=collections`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`template-library` · Template library** — reference `?screen=template-library`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`import` · Import to PageForge** — reference `?screen=import`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`pageforge-ai` · PageForge Assistant** — reference `?screen=pageforge-ai`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`portfolio-editor` · Portfolio editor** — reference `?screen=portfolio-editor`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`cv-editor` · CV editor** — reference `?screen=cv-editor`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`homepage-choice` · Personal homepage choice** — reference `?screen=homepage-choice`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.

### P5 · Composable site app pages (21 screens)

- [ ] **`site-app-library` · Add app page** — reference `?screen=site-app-library`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`site-app-settings` · Manage app pages** — reference `?screen=site-app-settings`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`site-tasks` · Tasks · Today** — reference `?screen=site-tasks`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`site-tasks-week` · Tasks · Week** — reference `?screen=site-tasks-week`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`site-fitness` · Fitness · Today** — reference `?screen=site-fitness`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`site-fitness-week` · Fitness · Week** — reference `?screen=site-fitness-week`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`site-workout` · Workout detail** — reference `?screen=site-workout`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`site-meal` · Meal detail** — reference `?screen=site-meal`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`site-reminders` · Fitness reminders** — reference `?screen=site-reminders`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`site-fitness-demo` · Public Fitness example** — reference `?screen=site-fitness-demo`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`site-calendar` · Calendar · Owner view** — reference `?screen=site-calendar`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`site-calendar-draft` · Calendar · Configure draft** — reference `?screen=site-calendar-draft`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`site-calendar-visitor` · Calendar · Preview as visitor** — reference `?screen=site-calendar-visitor`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`site-calendar-review` · Calendar · Review and publish** — reference `?screen=site-calendar-review`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`site-calendar-published` · Calendar · Published page** — reference `?screen=site-calendar-published`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`site-app-draft` · App page · Configure draft** — reference `?screen=site-app-draft`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`site-boards` · Boards directory** — reference `?screen=site-boards`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`site-board` · Kanban board** — reference `?screen=site-board`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`site-access` · Private page sign-in gate** — reference `?screen=site-access`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`site-assistant` · Assistant · Chat page** — reference `?screen=site-assistant`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.
- [ ] **`site-jobs` · Jobs · Tracker & listings** — reference `?screen=site-jobs`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.

### P6 · Account-wide billing (1 screens)

- [ ] **`billing` · Billing** — reference `?screen=billing`. Sonnet design approved + GPT QA approved; record master, preview, source and screenshots.

## Plan 7 · Cross-page journeys and final quality gate

- [ ] Verify `Marketing → Login → Studio → Sites → Create → Editor → Preview → Review/Publish` as one coherent, accessible journey.
- [ ] Verify `Choose app → Private draft → Configure → Owner preview → Visitor preview → Explicit publish → Published snapshot`.
- [ ] Verify `Calendar connected(private) → curated events → public preview → publish`, including absent events/invalid slug and after-release draft changes.
- [ ] Verify every app type uses a site-scoped page rather than an invented top-level workspace. Confirm Billing only lives under `/studio/billing`.
- [ ] Verify privacy/access across anonymous, site owner, authorized team viewer, and public curated visitor states.
- [ ] Compare marketing vs Studio vs distinct published-site brand identities; eliminate inconsistent cross-product chrome.
- [ ] Audit page/component reuse, library changes, duplicate masters, icon consistency and text/semantic token bindings.
- [ ] Audit 1440, 768 where needed, 375, light/dark/Copper, long Turkish text, touch/keyboard/reduced-motion states.
- [ ] Confirm that any changes to page-builder workflows match actual source and approved product behaviors.
- [ ] Confirm **64/64** active V12 screens appear exactly once in this coordinator and both role plans; cross-link every approved Figma node.
- [ ] Produce final design handoff: section dependencies, page-shell components, new reusable proposals, source/Storybook mapping and remaining runtime gaps.
- [ ] Review all rejected/deferred variants and record follow-up tasks without falsely marking them complete.
