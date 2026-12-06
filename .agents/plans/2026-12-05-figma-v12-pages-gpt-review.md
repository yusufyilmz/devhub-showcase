# MyDevStudio V12 · GPT / Opus Page Review and Final Polish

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

## GPT/Opus mandate: review, refine, do not flatten

- [ ] Before each screen: confirm Sonnet handoff, exact V12 screen ID, source/fixture, current Figma master and approved 1440 screenshot. Never claim approval from the existence of a frame alone.
- [ ] Compare original V12, Sonnet original and proposed refinement **side-by-side**. Preserve Sonnet composition unless a measured accessibility/usability defect requires change.
- [ ] Inspect component instances, sensible variants/properties, semantic variables, named text styles, Auto Layout, accessibility and design-token alignment.
- [ ] Do a minimal premium finishing pass where it helps: subtle shadows, hover/focus/selection, interaction affordance, type polish, spacing. Refuse decorative changes without benefit.
- [ ] Verify source/Storybook parity and label each behavior **static mockup**, **Figma prototype**, or **running renderer verified**. Do not imply Figma simulates auth, data, calendar publishing or live collaboration.
- [ ] Inspect 1440, 375, 768 when needed, alternate themes and Turkish long copy as applicable; check clipping, tap targets, label contrast and reduced motion.
- [ ] Review private/public/connected/curated, draft/live, sign-in/error and release states before approval.
- [ ] Create a labeled GPT refinement beside Sonnet's original, provide before/after screenshot and a short change log, then Approve or Return with precise blocking feedback.

## Plan 0 · Establish review framework

- [ ] Confirm that 64 V12 IDs and separate Sonnet ownership are in the coordinator.
- [ ] Inventory shared Figma shell/section/component masters and verify review-only node naming.
- [ ] Define screenshot comparison, accessibility and runtime verification checklist; reuse Opus handoff quality but not its minimalist aesthetics.
- [ ] Establish safe parallel workflow: do not edit the exact page Sonnet is designing.

## P1 · Marketing and access (5 reviews)

- [ ] **`home` · MyDevStudio home** — compare `?screen=home` → Sonnet original → GPT refinement. **Review focus:** Do not lose hero story, PageForge vs Fitness clarity or conversion path; check carousel behavior only if chosen. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`home-tr` · MyDevStudio home · Türkçe** — compare `?screen=home-tr` → Sonnet original → GPT refinement. **Review focus:** Check all Turkish copy and line breaks at 375; no English fallback in key navigation. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`examples` · Published examples** — compare `?screen=examples` → Sonnet original → GPT refinement. **Review focus:** Portfolio and site examples with a link to the creation flow. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`login` · Sign in and resume** — compare `?screen=login` → Sonnet original → GPT refinement. **Review focus:** Auth semantics, loading/error/return URL, no fictional authentication claim. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`private` · Private or unavailable page** — compare `?screen=private` → Sonnet original → GPT refinement. **Review focus:** Privacy leakage, access gate, accessible error message and authorized owner recovery. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **P1 quality gate:** no incomplete/failed screen is marked Approved; link precise Figma nodes and failures; no visual regression versus Sonnet.

## P2 · Published site examples and customer pages (14 reviews)

- [ ] **`site-home` · Restaurant home** — compare `?screen=site-home` → Sonnet original → GPT refinement. **Review focus:** An authored homepage under a business handle. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`about` · Restaurant about** — compare `?screen=about` → Sonnet original → GPT refinement. **Review focus:** An authored page under the same site navigation and theme. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`about-tr` · Restaurant about · Türkçe** — compare `?screen=about-tr` → Sonnet original → GPT refinement. **Review focus:** A published translation with matching page navigation. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`pricing` · Pricing** — compare `?screen=pricing` → Sonnet original → GPT refinement. **Review focus:** A representative pricing page with an owner-defined CTA. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`menu` · Restaurant menu** — compare `?screen=menu` → Sonnet original → GPT refinement. **Review focus:** An authored menu with categorized items and prices. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`product` · Product detail** — compare `?screen=product` → Sonnet original → GPT refinement. **Review focus:** An authored product page using a Split-style composition. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`collection` · Published collection** — compare `?screen=collection` → Sonnet original → GPT refinement. **Review focus:** An index with links to published collection entries. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`collection-item` · Collection entry** — compare `?screen=collection-item` → Sonnet original → GPT refinement. **Review focus:** An individual entry with its collection context. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`portfolio` · Personal portfolio** — compare `?screen=portfolio` → Sonnet original → GPT refinement. **Review focus:** Source-driven sections, visibility, link targets and PDF path. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`blog-home` · Blog template · Fieldnotes** — compare `?screen=blog-home` → Sonnet original → GPT refinement. **Review focus:** A warm editorial blog homepage with article cards. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`ecommerce-home` · Ecommerce template · Wild Grove** — compare `?screen=ecommerce-home` → Sonnet original → GPT refinement. **Review focus:** A product-led storefront with interactive category filters and a sample cart. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`services-home` · Services template · Studio Mellow** — compare `?screen=services-home` → Sonnet original → GPT refinement. **Review focus:** A bold service-business website with inquiry form prototype. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`cv` · Public CV** — compare `?screen=cv` → Sonnet original → GPT refinement. **Review focus:** PDF/download meaning and public access. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`visitor-chat` · Visitor chat** — compare `?screen=visitor-chat` → Sonnet original → GPT refinement. **Review focus:** The existing visitor-facing conversation entry, when enabled. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **P2 quality gate:** no incomplete/failed screen is marked Approved; link precise Figma nodes and failures; no visual regression versus Sonnet.

## P3 · Studio and page creation (9 reviews)

- [ ] **`studio` · Account Studio** — compare `?screen=studio` → Sonnet original → GPT refinement. **Review focus:** Switch between personal and business handles and open account tools. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`sites` · Sites** — compare `?screen=sites` → Sonnet original → GPT refinement. **Review focus:** Account-wide sites and drafts with one clear creation action. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`site-studio` · Site Studio · Pages** — compare `?screen=site-studio` → Sonnet original → GPT refinement. **Review focus:** Pages, visibility, current release, and optional app page library. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`create` · Create page** — compare `?screen=create` → Sonnet original → GPT refinement. **Review focus:** Approved title-first branch must remain intact. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`create-apps` · Create page · Use an app** — compare `?screen=create-apps` → Sonnet original → GPT refinement. **Review focus:** Six apps only; starts a PRIVATE app draft. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`template` · Choose a template** — compare `?screen=template` → Sonnet original → GPT refinement. **Review focus:** The approved optional page-type filters and template cards. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`layout` · Choose a custom layout** — compare `?screen=layout` → Sonnet original → GPT refinement. **Review focus:** The approved Single column, Split, and Cover choices. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`sections` · Choose starting sections** — compare `?screen=sections` → Sonnet original → GPT refinement. **Review focus:** The approved section picker with styles and sample preview. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`handle` · Choose a public handle** — compare `?screen=handle` → Sonnet original → GPT refinement. **Review focus:** A confirmed owner chooses the public address. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **P3 quality gate:** no incomplete/failed screen is marked Approved; link precise Figma nodes and failures; no visual regression versus Sonnet.

## P4 · Editing, settings and publishing (14 reviews)

- [ ] **`editor` · PageForge editor** — compare `?screen=editor` → Sonnet original → GPT refinement. **Review focus:** Save status must remain at BOTTOM of card/editor, revision consistent; source parity of section controls. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`preview` · Private page preview** — compare `?screen=preview` → Sonnet original → GPT refinement. **Review focus:** Owner preview with device widths and private status. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`visibility` · Page visibility** — compare `?screen=visibility` → Sonnet original → GPT refinement. **Review focus:** Draft status versus current published visibility, explicit release. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`release` · Review and publish** — compare `?screen=release` → Sonnet original → GPT refinement. **Review focus:** Review precise affected pages and changes; never imply auto-publish. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`settings` · Site settings** — compare `?screen=settings` → Sonnet original → GPT refinement. **Review focus:** Identity, homepage, language, and navigation settings. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`translations` · Page translations** — compare `?screen=translations` → Sonnet original → GPT refinement. **Review focus:** English and Turkish editing and release status. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`domains` · Domains and aliases** — compare `?screen=domains` → Sonnet original → GPT refinement. **Review focus:** Canonical address, verified domains, and compatible aliases. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`collections` · Manage collections** — compare `?screen=collections` → Sonnet original → GPT refinement. **Review focus:** Manage entries, visibility, and the published path. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`template-library` · Template library** — compare `?screen=template-library` → Sonnet original → GPT refinement. **Review focus:** A browseable library within the wider workspace. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`import` · Import to PageForge** — compare `?screen=import` → Sonnet original → GPT refinement. **Review focus:** Review sections and the destination before applying an import. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`pageforge-ai` · PageForge Assistant** — compare `?screen=pageforge-ai` → Sonnet original → GPT refinement. **Review focus:** Review a generated proposal for the page before applying it. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`portfolio-editor` · Portfolio editor** — compare `?screen=portfolio-editor` → Sonnet original → GPT refinement. **Review focus:** Real section visibility, layout modes and source items; screenshot-inspired control semantics. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`cv-editor` · CV editor** — compare `?screen=cv-editor` → Sonnet original → GPT refinement. **Review focus:** Document versions, source language, and public visibility. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`homepage-choice` · Personal homepage choice** — compare `?screen=homepage-choice` → Sonnet original → GPT refinement. **Review focus:** One published homepage, safe migration between portfolio/PageForge. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **P4 quality gate:** no incomplete/failed screen is marked Approved; link precise Figma nodes and failures; no visual regression versus Sonnet.

## P5 · Composable site app pages (21 reviews)

- [ ] **`site-app-library` · Add app page** — compare `?screen=site-app-library` → Sonnet original → GPT refinement. **Review focus:** Six app choices; verify not a separate workspace-tools sidebar. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`site-app-settings` · Manage app pages** — compare `?screen=site-app-settings` → Sonnet original → GPT refinement. **Review focus:** Per-page private/public + data-source + public-nav flags, no implicit exposure. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`site-tasks` · Tasks · Today** — compare `?screen=site-tasks` → Sonnet original → GPT refinement. **Review focus:** A general-purpose task agenda page, independent of Fitness. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`site-tasks-week` · Tasks · Week** — compare `?screen=site-tasks-week` → Sonnet original → GPT refinement. **Review focus:** Weekly task view, sharing the same task records and permissions. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`site-fitness` · Fitness · Today** — compare `?screen=site-fitness` → Sonnet original → GPT refinement. **Review focus:** Optional daily fitness page with workouts, meals, water and task completion. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`site-fitness-week` · Fitness · Week** — compare `?screen=site-fitness-week` → Sonnet original → GPT refinement. **Review focus:** Optional weekly fitness and nutrition schedule. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`site-workout` · Workout detail** — compare `?screen=site-workout` → Sonnet original → GPT refinement. **Review focus:** Owner-scoped exercises, sets, reps, notes and completion. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`site-meal` · Meal detail** — compare `?screen=site-meal` → Sonnet original → GPT refinement. **Review focus:** An optional meal entry page with portions, schedule and notes. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`site-reminders` · Fitness reminders** — compare `?screen=site-reminders` → Sonnet original → GPT refinement. **Review focus:** Never show owner-specific reminders or notifications publicly. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`site-fitness-demo` · Public Fitness example** — compare `?screen=site-fitness-demo` → Sonnet original → GPT refinement. **Review focus:** Public sample contains no private health/task data. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`site-calendar` · Calendar · Owner view** — compare `?screen=site-calendar` → Sonnet original → GPT refinement. **Review focus:** Calendar owner can see connected events; visitor cannot unless manually curated. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`site-calendar-draft` · Calendar · Configure draft** — compare `?screen=site-calendar-draft` → Sonnet original → GPT refinement. **Review focus:** Connected ⇒ private; public requires curated events; public without events invalid; valid slug and title. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`site-calendar-visitor` · Calendar · Preview as visitor** — compare `?screen=site-calendar-visitor` → Sonnet original → GPT refinement. **Review focus:** Public curated and private gate conditions both represented; venue only when allowed. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`site-calendar-review` · Calendar · Review and publish** — compare `?screen=site-calendar-review` → Sonnet original → GPT refinement. **Review focus:** What goes live must exactly match selected data; explicit publish confirmation. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`site-calendar-published` · Calendar · Published page** — compare `?screen=site-calendar-published` → Sonnet original → GPT refinement. **Review focus:** Release snapshot unaffected by later draft edits; navigation only when allowed; timezone Europe/Madrid. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`site-app-draft` · App page · Configure draft** — compare `?screen=site-app-draft` → Sonnet original → GPT refinement. **Review focus:** Non-calendar draft for five other apps; Board workspace/Trello provider; never live by default. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`site-boards` · Boards directory** — compare `?screen=site-boards` → Sonnet original → GPT refinement. **Review focus:** Board source permission and provider labeling. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`site-board` · Kanban board** — compare `?screen=site-board` → Sonnet original → GPT refinement. **Review focus:** Trello/workspace authorized boundaries; mobile columns. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`site-access` · Private page sign-in gate** — compare `?screen=site-access` → Sonnet original → GPT refinement. **Review focus:** Platform-owned gate, not user page; correct signed-out/unauthorized behavior. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`site-assistant` · Assistant · Chat page** — compare `?screen=site-assistant` → Sonnet original → GPT refinement. **Review focus:** Private authorized assistant versus separate curated visitor mode, no leaked context. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **`site-jobs` · Jobs · Tracker & listings** — compare `?screen=site-jobs` → Sonnet original → GPT refinement. **Review focus:** Private tracker data not displayed in public curated jobs list. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **P5 quality gate:** no incomplete/failed screen is marked Approved; link precise Figma nodes and failures; no visual regression versus Sonnet.

## P6 · Account-wide billing (1 reviews)

- [ ] **`billing` · Billing** — compare `?screen=billing` → Sonnet original → GPT refinement. **Review focus:** Must stay under /studio/billing account-level. Never appears in site-app library or public page menu. Check linked components, 375 px, relevant states, screenshots and React/Storybook source. Approve or return.
- [ ] **P6 quality gate:** no incomplete/failed screen is marked Approved; link precise Figma nodes and failures; no visual regression versus Sonnet.

## Plan 7 · Final library review

- [ ] Cross-check 64/64 active screens across the coordinator, Sonnet plan and GPT plan; each ID exists exactly once in each.
- [ ] Audit marketing, published sites, Studio, app pages and Billing consistency while preserving distinct site branding.
- [ ] Audit owner/private/public-curated flows and all Calendar snapshot semantics.
- [ ] Audit app creation vs site-page data source vs page-level visibility vs nav; Billing remains account-only.
- [ ] Audit Figma provenance: original, Sonnet design, GPT refined, approved. Remove unapproved claims, not source frames.
- [ ] Audit named typography styles, semantic variables, component properties, Auto Layout, real linked instances, all meaningful states.
- [ ] Inspect mobile accessibility, keyboard/focus, dark/Copper and Turkish where applicable, plus reduced motion guidelines.
- [ ] Provide final status matrix with exact Figma nodes and observed running React/Storybook evidence (or `not verified`).
- [ ] Return any substandard screens to Sonnet rather than forcing approvals.

## Paste into GPT/Opus

```text
Use mydevstudio-design-director and .agents/plans/2026-12-05-figma-v12-pages-gpt-review.md.
Pick the first Sonnet screen marked Ready for GPT review, not one still being designed. Read its V12 ?screen=<id>,
React source/fixture and Sonnet screenshot first. Preserve Sonnet’s composition and branding.
Inspect linked components, token/text-style bindings, Auto Layout, 1440/375 responsiveness, relevant themes,
public/private, draft/release and interaction states. Make only targeted finishing improvements; save alongside the original.
Capture before/after screenshots and note whether interactions are static, prototyped or verified in React.
Approve only if both design quality and technical correctness pass; otherwise return actionable feedback.
```

## Opus review log (2026-12-05)

Scope: completed Sonnet drafts only (P1, P2). Sonnet is active on P3/P4 "concept B" (`460:*`, `463:*`) and P5 — not touched. Refinements are copies named `V12 / <P> / <screen> / Opus review / <width>` at x ≥ 32000 on page `pages` (`103:314`); Sonnet originals unchanged. Live site not opened (Playwright browser held by another session) → parity checked against React source + `packages/i18n` copy. Checkboxes above stay open: 768, Dark, brand themes and runtime states are not drawn by Sonnet yet.

Batch structure audit, all 38 P1/P2 frames: **0 raw paints, 0 unstyled text, 0 unstyled shadows, 0 unbound gaps outside instances**. Remaining unstyled text/raw fills are inside library masters (StudioButton/Button/Badge use Inter — see Opus review plan pass 6; artwork media).

| Screen | Sonnet | Opus review | Findings → fix | Still open |
| --- | --- | --- | --- | --- |
| home | `422:4815` / `422:5151` | `464:8770` / `464:9090` | 🔴 sections after hero flush to 12 px and full-bleed; live `.home-container` = `min(1200px, 100% − 80px)` → 1200 container on Hero, Different worlds, Products, FAQ (instance padding override), Closing call. 🟡 copy drift vs `en/home.ts` → hero eyebrow/description, ✓ notes (“Start with a title”, “Private until you publish”), “Explore examples” = link + arrow-right (was outline), FAQ eyebrow “A FEW THINGS TO KNOW”, CTA `landing` + eyebrow “MAKE IT YOURS”, two-line title with period, note. 375: CTA kept `standard` (landing variant clips at 375). | 768, Dark/Copper; live FAQ has 14 questions (3 shown); `CTABlock` landing has no 375 layout (library) |
| home-tr | `424:978` / `424:1038` | `464:9398` / `464:9696` | same fixes with `tr/home.ts` strings (eyebrow “BİR FİKİRDEN KENDİ WEB SİTENE”, notes, “Örnekleri keşfet” link, “BİLMEN GEREKENLER”, “SENİN OLSUN”, CTA note). Long Turkish FAQ questions wrap cleanly at 1440 and 375. | artwork text stays English (library) |
| examples | `424:1573` / `424:1863` | `465:7486` / `465:7775` | 🔴 64 px gutters → 1200 container. 🟡 orphan last card + Orbit/Form repeated in the same column → Wild Grove = Atlas, Studio Mellow = `Featured` layout with Form Study (grid now opens and closes full-width); Featured action relabelled “Start from this”. | only 4 artworks exist (library gap); no app route for the index (mockup) |
| login | `426:1705` / `426:1768` | `468:7904` / `468:7982` | 🔴 hierarchy inverted vs `login-panel.tsx`: Google = outline, “Open studio →” = primary with arrow (both 46 px, `min-h-11`). 🟡 eyebrow uppercase; separator = rule · text · rule; password show/hide `icon/eye` (muted-foreground); back link = text variant + arrow-left (“← Back to portfolio”). | no Google mark in Icons (brand icons unavailable); brand bar + ThemeToggle, aside “Pick up where you left off.”, error/loading/disabled states not drawn; composition differs from React (split card) — kept as Sonnet direction, React gap |
| private | `426:1821` / `426:1852` | `468:8046` / `468:8083` | 🟡 React `NotFound` recovery card has icon tile + label + home icon → lock tile (`primary` 10 %, `radius/lg`), “PRIVATE PAGE” (`Code/Mono/xs`), `icon/home` on primary, `icon/log-in` on Owner sign in. | “Owner sign in” is V12-only (React offers Go home / Go back); copy differs from `pages.notFoundPage` |

### P2 · Published site examples (Opus copies at y 21000, same x as each Sonnet original)

Shared fixes applied to every P2 copy:

- **Designer notes removed from visitor copy** (“Image/Photo placeholder”, “… photograph needed.”, “· sample”, “A sample range for the design example.”, “Sample inquiry for the design example.”, “Cover artwork”): hidden or replaced with real copy. Frame names still say photos are needed.
- **Paired StudioButtons equal height** (outline/secondary 32 px next to a 46 px primary) on site-home, collection-item, portfolio, services-home, cv.
- **Bottom rhythm:** last content section `paddingBottom` bound to the hero's spacing variable (`spacing/3xl` at 1440, `spacing/2xl` at 375) — was 12–48 px, tight on the footer.
- Back links get `icon/arrow-left`; Download CV/PDF get `icon/download`.

| Screen | Sonnet 1440 / 375 | Opus 1440 / 375 | Page-specific fixes | Verdict |
| --- | --- | --- | --- | --- |
| site-home (Copper) | `430:6221` / `430:6400` | `469:8012` / `469:8156` | hero artwork Orbit → Form Study (purple/lime clashed with Copper) | APPROVED (Opus copy) |
| about | `432:2021` / `432:2125` | `469:8300` / `469:8391` | hero artwork → Form Study; Cards section padding bound to hero rhythm (375 was 12 px) | APPROVED (Opus copy) |
| about-tr | `432:2228` / `432:2330` | `469:8483` / `469:8574` | same as about | APPROVED (Opus copy) |
| pricing | `432:2433` / `432:2497` | `469:8666` / `469:8726` | equal-height tiers; chef's pick = `primary` 1.5 px border, “€38 per person · Chef's pick” (Card `gradient` variant renders silver under Copper → not used) | APPROVED (Opus copy); real renderer is the Pricing section master `421:5000` — not used here |
| menu | `432:2563` / `432:2658` | `469:8788` / `469:8883` | section headings `display` → `display-sm` at 1440 so H1 leads | APPROVED (Opus copy) |
| product (Sand) | `432:2757` / `432:2834` | `469:8982` / `469:9048` | reading column left-aligned to the heading (was floating at x 360); gap `spacing/xl` | APPROVED (Opus copy) |
| collection | `432:2911` / `432:3066` | `469:9114` / `469:9234` | shared fixes only | APPROVED (Opus copy) |
| collection-item | `432:3210` / `432:3302` | `469:9354` / `469:9427` | back link icon; buttons equal | APPROVED (Opus copy) |
| portfolio | `432:3390` / `432:3574` | `469:9500` / `469:9641` | download icon; buttons equal | APPROVED (Opus copy) |
| blog-home | `432:3747` / `432:3954` | `469:9782` / `469:9954` | 🔴 artwork clipped in narrow cards (“SIGNAL”, “Atlas”, “form.” cut) → Project card `Compact` layout (scales media); filter chips moved under the section heading; cover note → “Issue 07 · Cover story” | APPROVED (Opus copy) |
| ecommerce-home (Emerald) | `432:4163` / `432:4411` | `469:10128` / `469:10333` | chips moved into the product section; hero title break “Less blah. / More ta-da!” (was “ta-/da!”); sample notes removed | APPROVED (Opus copy) |
| services-home (Violet) | `432:4661` / `432:4800` | `469:10540` / `469:10652` | inquiry note → “Tell us what you're working on.” 🔴 contrast is a **code token** issue (below) | APPROVED with token blocker |
| cv (Slate) | `432:4933` / `432:4973` | `469:10765` / `469:10797` | back + download icons | APPROVED with token blocker |
| visitor-chat | `432:5013` / `432:5070` | — | 🔴 chat redrawn from Card/TextArea; rule = preserve the implemented Studio/portfolio chat (`packages/assistant` chat window). Use the existing chat design or a labelled slot. No Opus copy. | **RETURNED to Sonnet** |

Final integrity check on all 36 Opus copies: 0 text overflow, 0 raw paints, 0 unstyled text outside instances, instances intact (no detaches).

Not verified on P1/P2: 768, Dark, other brand modes, runtime states, live site side-by-side (browser busy), Code Connect (pages use mapped instances only; no new mappings).

## Opus technical review of GPT P1/P2 proposals (2026-12-05, preliminary)

Authorized by the user as a preliminary technical review. These proposals are candidates, not approved final designs. GPT's composition, copy and UX are kept. Review copies are named `V12 / <P> / <screen> / Opus review of GPT / <w>` on `pages` (103:314), at x 6405 (1440) and 7965 (375), on the same row as the GPT original.

**Batch audit, all 36 GPT frames:** 0 raw paints, 0 unstyled text, 0 unlinked shadows, 0 text overflow, 0 text under 12px, Geist and Geist Mono only. Every component is a linked instance. 653 instance text properties match the rendered text. The 120px desktop container padding on home, home-tr and examples (8 + 8 + 4 values) has no spacing token; this is the known container gap.

**Contrast (each text fill and background resolved through its variable):** Studio, Copper and Sand pass. Emerald (ecommerce-home) fails with button text 3.01:1 and secondary text 4.44:1. Violet (services-home) fails with 3.00 and 4.41. Slate (cv) fails with 3.01, and secondary text on the CV sheet is 4.20. Figma matches `palettes.css`; the follow-up is in the effects/foundations plan. The decorative CTA "↗" (1.18) is exempt.

| Screen | GPT 1440 / 375 | Opus review copy | Technical result | Status |
| --- | --- | --- | --- | --- |
| home | `494:10894` / `494:11134` | — | Clean. Restaurant example uses Atlas artwork (only 4 artworks, foundation follow-up). | ✅ technical pass |
| home-tr | `494:11369` / `494:11644` | — | Clean. Hero mock uses Card `gradient`, which ignores palette modes (foundation follow-up). English home has no matching hero mock; the locale difference is a GPT decision. | ✅ pass, dependency |
| examples | `494:10410` / `494:10655` | — | Clean. Atlas is used for both restaurant and shop, and "form." for both pantry and services (artwork follow-up). | ✅ pass, dependency |
| login | `489:10330` / `489:10381` | `534:16945` / `534:17003` | Fixed: Privacy and Terms were two stacked text buttons, and at 375 both carried the back-arrow icon. Replaced with the muted `Code/Text/xs` legal notice that staged `site-login-screen.tsx` renders (Google consent line, plus "Before continuing, review our Privacy Policy and Terms of Service." with underlined links; copy from `legal.ts`). The title "Sign in to your studio." differs from React ("Welcome to your portfolio studio."); GPT owns copy. | ✅ fixed on copy |
| private | `494:14176` / `494:14801` | `534:17062` / `534:17098` | Fixed: "Owner sign in" (outline) was 32px next to the 46px primary, now 46px. React `NotFound` has no owner sign-in action (code gap already logged). | ✅ fixed on copy |
| site-home, about, about-tr, pricing, menu, product, collection, collection-item, portfolio, blog-home | `494:14834`…`494:16670` | — | Clean structure and contrast. Artwork is unrelated to the site subject (artwork follow-up). The pricing "Get in touch" / "See sample dishes" mismatch is already returned to GPT in the page-version review. | ✅ technical pass |
| ecommerce-home | `498:15864` / `498:16063` | — | Structure clean. Emerald contrast fails in code. | 🟡 code dependency |
| services-home | `498:16264` / `498:16376` | — | Structure clean. Violet contrast fails in code. | 🟡 code dependency |
| cv | `498:16489` / `498:16526` | — | Structure clean. Slate contrast fails in code. | 🟡 code dependency |

**Shared master defect found (not edited, sent to the library owner):** in `MyDevStudio / SectionHeading` set `117:332`, the 9 display-sm, display and display-lg variants have Eyebrow, Title and Description text that isn't wired to the `eyebrow`/`title`/`description` properties. Only `variant=standard` is wired. Every GPT page heading uses a display variant, so the instance properties keep the master defaults (for example, login's `title` property is "Welcome to your portfolio studio." while the canvas shows "Sign in to your studio."), and Code Connect would emit stale text.

**Not verified:**

- 768 frames (none drawn).
- Dark mode.
- Runtime states (error, loading, submitting).
- Live-site side-by-side.
- Keyboard order (static frames).

User selection and runtime verification are still open. Review readiness is not approval.

## Final disposition of the 64 V12 screens (handoff §14 and §16, 2026-12-06)

**How this was checked:**

- **Batch audit of every preferred frame on `pages` `103:314`:** linked instances, hard-coded paints, text without a style, raw effects, `shadow/xl` and `2xl` use, text under 12 px, Inter use, and horizontal overflow.
- **Screenshots** of the P1/P2 proposals (earlier pass), Make it yours (Private dining off and on), editor arrival, "Review what goes public", shared app states and calendar states.
- **Text searches** across all 60 P5 frames for wording that would expose data, and a check that Tasks checkboxes agree with their completed styling.

**Approval status:** "User approval" is **not confirmed** for any screen. The handoff preferences are recommendations, not approval.

**Statuses:**

- Design: Complete, Needs refinement, or Blocked.
- Technical: Verified (audit plus screenshot), Partial (audit only, or open dependency), or Not verified.

**Rule for preview artwork:** hard-coded colours and text without a style inside the embedded customer-site previews (`Preview stage`, `Preview window`, `Live preview`, `Canvas`, `Site preview`) are allowed standalone artwork with independent branding. The Studio interface around them is clean on every Lead frame. Their tiny text (under 12 px) is a scaled thumbnail, not interface text.

### P1 Marketing and access (5)

| Screen | Preferred 1440 / 375 | Previous reference | Design | Technical | Remaining work |
| --- | --- | --- | --- | --- | --- |
| home | Sonnet revised `478:10146` / `478:10235` | GPT `494:10894`, Opus `464:8770` | Complete; use GPT's "Turn your idea into a site." messaging where it fits | Verified (0 issues; 1 raw effect = hero glow artwork) | carousel playback not verified |
| home-tr | GPT `494:11369` / `494:11644` | Opus `464:9398` | Complete | Verified | hero mock uses Card `gradient` (foundation) |
| examples | GPT `494:10410` / `494:10655` | Opus `465:7486` | Needs refinement: real template previews instead of Atlas/Orbit/Signal/Form (§8) | Verified | artwork dependency |
| login | Opus review of GPT `534:16945` / `534:17003` | GPT `489:10330` | Complete | Verified | the title copy differs from React |
| private | Opus review of GPT `534:17065` / `534:17098` | GPT `494:14176` | Complete | Verified | React `NotFound` has no owner sign-in |

### P2 Published websites (14)

| Screen | Preferred 1440 / 375 | Design | Technical | Remaining work |
| --- | --- | --- | --- | --- |
| site-home, about, about-tr, menu, product, collection, collection-item, portfolio, blog-home | GPT `494:14834`/`14967`, `494:15100`/`15174`, `494:15249`/`15323`, `494:15520`/`15615`, `494:15714`/`15775`, `494:15836`/`15956`, `494:16076`/`16146`, `494:16216`/`16360`, `494:16504`/`16670` | Complete | Verified | the artwork doesn't match the site subject (only 4 artworks) |
| pricing | GPT `494:15398` / `494:15458` | Needs refinement: "Get in touch" vs "See sample dishes" CTA mismatch | Verified | align CTA with copy |
| ecommerce-home | GPT `498:15864` / `498:16063` | Complete; keep the sample-shop disclosure | Partial: Emerald contrast fails in code | `palettes.css` |
| services-home | GPT `498:16264` / `498:16376` | Complete | Partial: Violet contrast fails in code | `palettes.css` |
| cv | GPT `498:16489` / `498:16526` | Complete | Partial: Slate contrast fails in code | `palettes.css` |
| visitor-chat | Sonnet original `432:5013` / `432:5070` | **Blocked**: it redraws the chat. No chat component exists in the library; it needs a capture of the implemented `packages/assistant` chat window | Not verified | capture the real chat, don't redraw |

### P3 Studio and creation (9)

| Screen | Preferred 1440 / 375 | Design | Technical | Notes |
| --- | --- | --- | --- | --- |
| create | Lead `545:16994` / `546:17049` (+ AI helper `553:17492`) | Complete | Verified: interface clean, previews are artwork | one view; the AI step is optional |
| create-apps | Lead `548:17094` / `548:17410` | Complete | Verified | — |
| template | Lead `549:19743` / `549:21651` | Complete | Verified | the previews are artwork, not linked sections (§8.3) |
| layout (Make it yours) | Lead `549:22645` / `549:23004` (+ recovery `553:17724`, add to existing site `583:22716`/`583:22857`, Private dining on `562:19682`/`562:19941`) | Complete | Verified: an excluded page leaves the navigation and the count (2 vs 3 pages); Home is locked "always included" | handoff §9 issue already fixed |
| sections | Lead `552:17253` / `552:17670` | Complete (mobile layout options made full width 2026-12-05) | Verified | optional, outside the required path |
| handle | Lead publish address `552:18081` / `552:18369` (+ states `553:17858`) | Complete | Verified | the address is chosen at publishing |
| studio, sites, site-studio | Sonnet concept B `460:5726`/`460:5906`, `463:5722`/`463:5861`, `463:5996`/`463:6185` | Complete (user-reviewed alignment) | Verified (0 issues) | — |

### P4 Editing and publishing (14)

| Screen | Preferred | Design | Technical | Notes |
| --- | --- | --- | --- | --- |
| editor | concept B `463:6376` + arrival `555:17571`/`555:17975` + mobile panels `564:18334`/`18497`/`18660`/`583:23950` + states `555:19801` | Complete (the mobile editor uses Preview/Sections/Edit panels plus a keyboard state) | Verified | — |
| preview, visibility | concept B `463:6570`/`6654`, `463:6738`/`6808` | Complete | Verified | reconciled by the "Review what goes public" board |
| release | Lead `583:24141`/`583:24225`, live `555:18371`/`555:18642`, states `555:19936` | Complete: visibility separate from menu placement, the claimed address reused, the excluded items listed | Verified | success shown only after confirmation (static) |
| settings, translations, domains, collections, import, pageforge-ai, cv-editor, homepage-choice | Lead `555:18909`/`19273`, `555:21879`/`21983`, `555:19603`/`19703`, `555:22087`/`22242`, `555:22397`/`22663`, `555:22929`/`22988`, `555:20669`/`20803`, `555:20937`/`21409` | Complete | Verified: interface clean, raw values only in previews | — |
| portfolio-editor | Lead `555:20009`/`555:20339` + phone panels `583:23110`/`23394`/`23672` | Complete | Verified | — |
| template-library | Templates page Lead `553:38609` / `553:42790` | Complete (library, details, preview, add page, saved) | Verified: interface clean | the flagship compositions aren't linked to sections (§8.3) |

### P5 App pages (21)

| Family | Preferred | Design | Technical | Notes |
| --- | --- | --- | --- | --- |
| Shared (app-library, app-settings, app-draft, access) | concept B `464:5826`/`6005`, `464:6184`/`6233`, `464:8086`/`8137`, `464:8444`/`8479` + shared states `555:23047` | Complete | Verified: the privacy wording is correct ("Publishing an app page exposes only content you explicitly approve…"); offline doesn't promise sync | — |
| Tasks (tasks, tasks-week) | concept B `464:6276`/`6364`, `464:6448`/`6512` + states `583:24528` | Complete | Verified: 0 checkbox/completed mismatches | — |
| Fitness (6) | GPT Work original `444:4798` (approved) + concept B week, workout, meal, reminders, demo `464:6740`…`464:7337` + states `583:24724` | Complete (protected) | Partial: not re-audited, approved direction | — |
| Calendar (5) | concept B `464:7380`…`464:8023` + states `583:24426` + no selection `569:18450`/`18512` | Complete: curated events, Europe/Madrid, snapshot | Verified | the shared Calendar section now has week, dialog and states (§12) |
| Boards (boards, board) | concept B `464:8188`/`8264`, `464:8340`/`8392` + move-card states `570:18502`…`570:18588` + sources `583:24628` | Complete: keyboard/menu move | Verified | the shared Board section now uses Trello Card/List column components (§12) |
| Assistant | concept B `464:8514`/`8586` + states `583:24864` | Complete; reuses the chat | Partial | — |
| Jobs | concept B `464:8658`/`8714` + public listings `571:18546`/`18579` + states `583:24794` | Complete: "applications and notes are never public" | Verified | no auto-apply promised |

### P6 Account (1)

| Screen | Preferred | Design | Technical | Notes |
| --- | --- | --- | --- | --- |
| billing | Sonnet original `436:6091` / `436:6149` | Complete | Verified (0 issues) | no newer version |

**Not verified anywhere (honest gaps):**

- 768 frames (only drawn where noted).
- 320 and 390 widths.
- Dark and alternate palettes on Studio screens: they are Light only. Site palettes were checked on P2.
- Prototype playback.
- Running React behaviour.
- The live-site side by side.

**Totals:**

| Status | Count | Screens |
| --- | --- | --- |
| Design complete | 61 | the rest |
| Needs refinement | 2 | examples, pricing |
| Blocked | 1 | visitor-chat |
| Technical verified | 53 | the rest |
| Technical partial | 10 | ecommerce-home, services-home and cv (contrast in code), 6 Fitness screens, Assistant |
| Technical not verified | 1 | visitor-chat |

Template previews are tracked under §8, not as a screen status.
