# MyDevStudio: templates, creation, and remaining app work

> **Current ownership (2026-12-06, user handoff).** Claude Sonnet owns design creation, refinement, technical review and engineering handoff, superseding earlier assignments. Approvals and deferred foundations are unchanged. See the [lead handoff](2026-12-05-figma-lead-handoff.md).

**Date:** 2026-12-05, Europe/Madrid.  
**Status:** Planning update. v6 ownership revision approved; individual designs and implementation remain unapproved/unverified.  
**Goal:** Help a person find a useful starting point, make it their own, and reach an editable private draft with minimal setup.

## Decisions for this program

The user's priority order is **Templates first, Create second, remaining editor/app gaps third**. Treat P3, P4, and P5 as original V12 inventory groups, not this program's priority levels.

| Workstream | Outcome | Plan |
| --- | --- | --- |
| 1. Templates | A visual discovery and preview experience, coherent starter websites, and reusable page compositions | [Template experience](2026-12-05-figma-template-experience.md) |
| 2. Create | A short, context-aware journey with optional AI and a direct blank-page shortcut | [Creation and onboarding](2026-12-05-figma-create-onboarding.md) |
| 3. Editor and app completion | Reconcile existing boards, finish missing states, and verify connected journeys | [Editor experience](2026-12-05-figma-editor-experience.md) and [Remaining app work](2026-12-05-figma-app-pages-remaining.md) |

The existing effects/foundations plan, `.agents/plans/2026-12-05-figma-effects-foundations-followups.md`, is **deferred by the user**. Its Background Code Connect, GlowBackground, optional SectionFrame glow, shadow normalization, and serif decision remain a separate future task. Do not execute its branch, commit, push, or PR instructions through this program.

## Evidence and limits

The previously inspected GitHub default branch, relevant Notion tickets, Figma page inventory, three creation/template screenshots, the live homepage, and Once UI's interactive creation flow were inspected. The user's local checkout was not available. These plans are a downloadable supplement, not changes installed in that checkout.

- The repository contains **23 starter records**, organized here into **18 browsing families**. Source definitions do not prove finished Figma design or working production journeys.
- All **21 P5 inventory screens already have 1440 and 375 Sonnet concept B boards** in Figma. Preserve them and establish what remains from review evidence. Presence is not approval.
- The six P3 creation-related screens and P4 template library also exist. Their original nodes remain references, not deletion targets.
- The current Figma page list has no separate Templates page. Creating that destination is a future design task in this program.
- Remote legacy V12 plans and Notion screen tickets do not include all of today's local/Figma progress. Do not reset local checks to match them.

See [source evidence](../../docs/references/figma-next/2026-12-05-source-evidence.md) and [supplemental inventory](2026-12-05-figma-templates-create-inventory.json). The original 64-screen inventory stays unchanged.

## Product direction

The normal guided journey has three stages: **Choose a starting point → Make it yours → Your private draft**. Only the first two are setup views. The third is the editor opening the saved draft. A blank draft still takes a title and one create action. An already selected template goes directly to personalization.

AI is an optional helper throughout, using the existing proposal, review, apply, and dismiss contract. It never becomes the only way forward. Layout, sections, app connections, and public address setup are contextual options, not mandatory screens for every user.

Templates have two deliverables: the product surfaces used to discover them and the actual starter pages people receive. A theme variant alone does not count as another template. Existing Fieldnotes, Wild Grove, and Mellow directions should become coherent selectable experiences, preserving their approved work.

## Boundaries

- Reuse existing shared components, compositions, icons, token bindings, section masters, and exports. Keep platform headers, footers, and Studio Chat intact. Customer-site templates use their existing customer-site header/footer variants and never receive the platform footer accidentally.
- Keep current themes. Do not start a new multi-brand architecture or expand Mezatonline work.
- Figma composition can proceed while Code Connect completes. Preserve master IDs and public properties; final code parity is a separate gate.
- Draft creation is private. Publication, public address claiming, and connecting external sources remain explicit actions.
- Apps belong to the selected site. Billing belongs to the account. Templates must not copy private app records, credentials, another owner's identifiers, or public handles.
- Known shared token, font, shadow, and contrast issues stay with their existing owner. Log a dependency; do not hide it with raw overrides or migrate effects while their code contracts are unsettled.
- Do not stage, commit, push, publish, deploy, create a PR, or change Notion status merely because a plan exists. Execution needs its own authorized task.

## Design sequence and ownership

**Approved v6 ownership (2026-12-05): GPT Work + Opus are the production team; Sonnet is the creative specialist.** This section supersedes earlier Sonnet-first page instructions, without invalidating existing evidence or approved section work.

1. **GPT Work leads Templates.** Inspect all existing versions, choose the strongest starting point by page, and own the final catalog, details, previews, selection and starter compositions. Give Sonnet bounded creative briefs for distinctive flagship identities, artwork and layouts only where they add value. GPT integrates the selected ideas and hands the final family to Opus.
2. **GPT Work leads Create and onboarding directly.** Develop the two-view journey as soon as the shared catalog and preview model are stable. Do not wait for Sonnet to generate a version of every screen. Prioritize task clarity, manual completion, meaningful previews, recoverability and the editor arrival. Use Sonnet for an alternative concept only if a real creative decision remains.
3. **Expand template coverage.** GPT owns consistent product interaction; Sonnet may explore the remaining creative identities on separate boards. Preserve existing starter IDs, complete page sets and actual previews. Add the planned research, open-source and nonprofit proposals.
4. **GPT Work leads Editor and remaining app gaps.** Use the [editor continuation plan](2026-12-05-figma-editor-experience.md) and existing app plan. Reconcile P4/P5 boards, fix only verified gaps, and protect finished Fitness and Studio Chat designs. Editor arrival is part of priority 2; broader editor/app work follows.
5. **Opus performs independent technical acceptance** on GPT-released families: linked instances, variables/styles, properties, Auto Layout, responsiveness, contrast/focus, Code Connect, React/Storybook parity and state/permission integrity. Fix only bounded technical defects on an owned review copy; return design decisions to GPT. No competing creative version by default. Do not make a design worse to match an implementation limit.
6. **Coordinator/user decides material product changes.** GPT Work can own later implementation only under a separately authorized task. Distinguish design recommendation, technical acceptance, user selection, code mapping and runtime evidence. Effects and foundations stay deferred.

One writer per family or shared master. GPT and Opus can work concurrently on different released families; Sonnet may explore independent, assigned concepts. Use a single shared progress ledger and do not require three versions of each screen. No historical checkbox is automatically completed by an ownership change.

**Baseline selection:** compare available GPT proposal, Opus review, Sonnet original/revision and current live implementation at matching viewport/theme/content. Prefer GPT's UX and concise language when stronger, not simply because of its author. Preserve the strongest Sonnet composition and Opus technical fixes. Keep existing frames and record a reason for selecting a final baseline. See the [page decision evidence](../../docs/references/figma-next/2026-12-05-page-version-review.md).

## Figma organization

Create or reuse a **Templates** page for template experience boards, starter families, page starters, and their state boards. Keep each family together, with versions stacked vertically and different families arranged in separate columns, following the user's existing Sections organization.

Create a clearly labelled **Create · Exploration** area/page for the revised connected journey. It is an exploration destination, not a replacement for existing approved pages. Preserve current P3/P4 originals and their IDs. Keep reusable masters in the existing UI/Sections library areas.

Use review copies for meaningful revisions and attach source node links. UI screen labels, implementation gaps, and review annotations belong outside product frames. Product screens should show useful user information rather than developer placeholders.

## Definition of ready

For each selected deliverable, record its source ID, design node IDs, screenshots, prototype path, component references, known code gaps, review result, and approval status. Default design sizes are 1440 and 375; check narrower 320, 390, or intermediate 768 when source acceptance or behavior requires it. Review Light, Dark, and a representative alternate theme; include long Turkish labels where relevant.

The main acceptance journeys are template-to-draft, title-only blank creation, add page to an existing site, optional app creation, manual completion without AI, AI review and dismissal, and first publication with address selection. A board's existence or an agent's self-report is not a completed journey.

## Validation and completion evidence

This planning turn inspected sources and representative screenshots only. Application tests, Figma design acceptance, usability testing, production verification, and approval are **Not run**. Package integrity and inventory consistency checks are recorded in the accompanying handoff README when executed.

For future repository changes, run the current applicable gates from AGENTS.md. Documentation gates are `pnpm check:docs` and `pnpm check:links --no-external`; code work additionally needs targeted behavior tests and the current repository PR gates. Never infer test success from this plan.

## Current Figma evidence

The current candidates are the [1440](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=553-38609) / [375](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=553-42790) Lead library, the [1440](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=549-22645) / [375](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=549-23004) Lead personalization views, and the [mobile editor Preview panel](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=564-18334) with separate Sections and Edit panels. GPT Work owns the unfinished families and can continue independently. Sonnet and Opus's prior boards remain design references.

The first batch added four desktop/mobile inner-page pairs, retained the strongest existing homepages, connected the selected restaurant journey with read-back Figma node links, and corrected the default draft selection and app copy. Individual results are recorded in the four companion plans. Component and screenshot checks are scoped to the edited views. Runtime, user approval, and full design-system acceptance remain open.

Live Figma confirmed a desktop and mobile frame for all 64 stable V12 screen IDs, including the 21 app entries. This establishes frame coverage. Final visual disposition still needs evidence for the remaining original screens. The local starter definitions match all 23 versioned source IDs in the 18 existing browsing families, with no missing or extra IDs in the mapping.

### Completion batch, 2026-12-06

Template page sets and states, Create states and existing-site view, phone portfolio panels, publish review and app state boards were added. Details are in the four companion plans; preferred candidates are in the lead handoff.

## Engineering handoff (handoff §15, source re-checked 2026-12-06)

This document prepares the code work; it implements nothing. The Create plan §11 has the original dependency table. The rows below are re-confirmed against the current working tree. Re-read the source and scoped `AGENTS.md` before starting each task. Don't weaken authorization to make a public template library work, and don't invent backend support for a design proposal.

| # | Task | Current source (2026-12-06) | Work and tests |
| --- | --- | --- | --- |
| H1 | Handle-free site and template drafts | `actions.ts` `createSite` and `applyStarter` parse a required `handle`. `createPageFromTitle` → `drafts.ts` `createFirstPage(title, slug, language, requestId)` already creates a first site without one. | Let `createSite` and `applyTemplate` accept no handle (repository and RPC). Keep `claimHandle` for publishing. Write failing tests in `templates.test.ts` and the drafts repository tests, then make them pass. A migration goes under `supabase/migrations` and is **not** applied to production without approval. |
| H2 | Handle-free AI apply | `views/pageforge/assistant.tsx` sends an optional `handle` field into `applyAction`. | Remove the handle from the create path. Keep the reviewed-proposal, stale-revision, owner and atomicity checks. |
| H3 | Template registry expansion | 23 starters: 10 in `services/pageforge/templates.ts` and 13 in `block-templates.ts`, all `version: 1`, with `${id}@${version}` keys. `instantiatePageForgeTemplate` validates page subsets plus exactly one homepage and creates fresh IDs. | Add the six flagship identities (Alex Rivera, Olive & Ember, Fieldnotes, Wild Grove, Mellow, Tallyboard) as **new** versioned starters or variants. Keep the existing IDs and keys. Every section a flagship uses must exist in the `pageforge.ts` schema. Record unsupported compositions (Figma §8.3) instead of shipping them. |
| H4 | Template appearance and language | Instantiation uses `theme: "system"` and `language: "en"`. | Pass the chosen palette, theme and content language through deliberately. Keep interface locale separate from content language. |
| H5 | Public sample catalogue | `app/studio/sites/templates/page.tsx` calls `requirePageForgeBuilder()`. | Add a separate, read-only public route for fictional samples. Keep the authenticated apply route as it is. Previewing must not create drafts or use capacity. |
| H6 | Existing-site add page | `addStarterPage(siteId, form)` and `createTitledPage` exist. | Inherit the site's theme and homepage. Never change the site's appearance from the add-page form. Show a capacity error with no partial pages. |
| H7 | Safe retries and owner isolation | Every create path carries `requestId` (`pageForgeIdSchema`). | Make duplicate submissions return the existing draft. Add tests for failed applies leaving no partial site, and for owner-only access (security-reviewer agent). |
| H8 | Publishing snapshot and first address | `claimHandle` is separate. Publishing is described in the editor plan. | Choose the address at first publication and reuse a claimed one. Publish an explicit snapshot so draft edits never change it. Keep page visibility separate from menu inclusion. Show the success state only after the server confirms. |
| H9 | App pages list | `app/studio/sites/[siteId]/apps/page.tsx` is a "coming soon" placeholder. | Build the list from real app readiness. Publishing an app page exposes only curated records; connected and private data stay protected. |
| H10 | Mobile editor panels | Figma `564:18334`/`18497`/`18660`, keyboard `583:23950`. | Use Preview, Sections and Edit panels that keep the selected section and unsaved edits, restore focus, and stay usable with the keyboard open. |
| H11 | New Figma components → Code Connect | New on 2026-12-06: Skills A card `599:44771`, Languages A item `599:46184`, Custom list row `599:46375`, Accordion chapter row `604:6716`, Trello Card `618:26591` and List column `618:26616`. | Add `.figma.ts` mappings next to the React owners (skills, languages, custom, accordion sections, `@shared/trello` card and list) once the prop names are confirmed. Don't publish through the MCP. |
| H12 | Palette contrast | Emerald, Violet and Slate light primaries are about 3.0:1 with white; muted text is 4.20–4.44:1. | Fix in `palettes.css` and re-measure every brand in Light and Dark (effects and foundations plan). |

**Kept deferred (handoff §13):** Background Code Connect, GlowBackground, SectionFrame glow, glow-ellipse migration, shadow presets and token parity, the serif decision, typography/radius reconciliation, StudioButton/Button/Dialog fonts (Inter), and token naming. These stay in `2026-12-05-figma-effects-foundations-followups.md`.

**Gates for each code PR:**

- Targeted `pnpm exec vitest run --project <name> <files>`.
- `cd packages/<pkg> && pnpm exec tsc --noEmit -p .`
- `pnpm check`
- `pnpm --filter my-dev-studio build` when behaviour changes.
- Browser checks for the creation, editor and publishing journeys.
- No commit, push or deploy without an explicit request.

## Execution checklist

- [ ] **G1.1** Reconcile current local progress, active agents, Figma originals, and the supplemental inventory without resetting completed work.
- [x] **G1.2** Assign one owner per template/create/app family and record review handoff boundaries.
- [ ] **G2.1** Complete and review the flagship template discovery, detail, preview, and selection journey.
- [ ] **G2.2** Complete and review Create's two setup views, direct blank shortcut, and editor arrival.
- [ ] **G2.3** Complete the agreed existing-template coverage and new family proposals with full page sets.
- [ ] **G3.1** Finish only the outstanding app states and journeys identified by current evidence.
- [ ] **G4.1** Record accessibility, responsive, theme, prototype, and content-review evidence for each approved family.
- [x] **G4.2** Prepare the separate code handoff, listing contract gaps and preserving the deferred effects task.
- [ ] **G4.3** Reconcile source tickets and plans after real verification; report remaining blockers and obtain the user's design selection before replacing originals.
