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
