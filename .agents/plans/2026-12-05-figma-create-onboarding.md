# MyDevStudio: a shorter creation and onboarding journey

> **Current ownership (2026-12-06, user handoff).** Claude Sonnet owns design creation, refinement, technical review and engineering handoff, superseding earlier assignments. Approvals and deferred foundations are unchanged. See the [lead handoff](2026-12-05-figma-lead-handoff.md).

**v6 owner:** GPT Work directly leads final UX and design; Opus performs independent technical acceptance. Sonnet is optional for a bounded alternative concept or artwork, not a required first pass. Follow the [current Figma review](2026-12-07-figma-final-review-plan.md). Preserve original P3/P4 frames and all progress. The editor arrival is part of this priority; broader editing gaps are in the [editor experience plan](2026-12-05-figma-editor-experience.md).

**Date:** 2026-12-05.  
**Goal:** Let a person create a useful private draft quickly, see their own content take shape, and keep moving with or without AI.  
**Status:** Proposed design and later implementation plan. Current source and original boards inspected; redesigned screens and runtime behavior are not delivered by this document.  
**Priority:** Second, after the template experience; develop the connected journey as soon as the shared picker and preview direction are stable.

Read the [historical program](https://github.com/yusufyilmz/devhub-showcase/blob/5cfa8f6532de65c9e20d56d117a791d250241da4/.agents/plans/2026-12-05-figma-templates-create-program.md), [historical template plan](https://github.com/yusufyilmz/devhub-showcase/blob/5cfa8f6532de65c9e20d56d117a791d250241da4/.agents/plans/2026-12-05-figma-template-experience.md), and current root/scoped AGENTS.md before execution. Preserve local progress and all unrelated work.

## 1. The decision

Use **Choose a starting point → Make it yours → Your draft** as the journey. There are **two setup views**, followed directly by the editor. Do not insert a third confirmation form, a congratulatory screen, or another Continue button before editing.

Preserve the fastest path: **type a title → Create private draft → editor**. A user who already selected a template enters personalization directly. A returning user adding a page does not repeat site onboarding.

Create is also an activation experience, but it does not need to become account onboarding. Account registration, site creation, page creation, app configuration, and publication have different consequences; preserve these distinctions while shortening the path to useful work.

This follows the [current product model](https://github.com/yusufyilmz/devhub-showcase/blob/main/.agents/skills/mydevstudio-product-direction/references/product-model.md), [PFG-066 Create page](https://app.notion.com/p/42c31f7bdb568138941df8b88ea6b688), and [PFG-067 Use an app](https://app.notion.com/p/42c31f7bdb5681479616e69fda8a1ce4). Those sources require title-only private creation, preserved site/sign-in context, and optional starting methods.

## 2. What the Once UI reference contributes

The public [Once UI Stack flow](https://once-ui.com/dashboard/stack?surfaces=agency&name=my-studio) was inspected through its interactive UI on 2026-12-05. Its five visible stages were Idea, Surfaces, Services, Brand, and Launch. The inspected path selected a studio website, reviewed recommended surfaces, skipped service configuration and signed-in brand generation, and reached a final build summary. No account was created and no purchase/download was performed.

Adopt the useful patterns: visual starting points, an optional description/helper, editable recommendations, clear progress, and a summary of what the user receives. For MyDevStudio, the selected-page summary belongs beside the personalization preview. Services, deployment infrastructure, databases, and payment-provider decisions do not belong in ordinary site creation unless a real user task requires them.

This is a product recommendation, not evidence that fewer steps improve retention. Validate completion, comprehension, and time to the first meaningful edit against the current flow.

## 3. Existing screens and their new roles

Keep the original V12 screen IDs for traceability. The user's `create-ap` refers to `create-apps`; `handles` refers to `handle`.

| Existing screen | Current desktop / mobile nodes | Role in revised experience |
| --- | --- | --- |
| `create` | `433:4505` / `433:4537` | Contextual start with the title-only shortcut and visual starting options |
| `create-apps` | `433:4571` / `433:4688` | Optional app branch, reusing the selected site's app catalog |
| `template` | `433:4809` / `433:4923` | Shared template selection, skipped when already selected |
| `layout` | `433:5041` / `433:5076` | Optional structure control in personalization/editor |
| `sections` | `433:5113` / `433:5185` | Optional section selection, never a universal gate |
| `handle` | `433:5259` / `433:5292` | Public address setup in publishing, with code parity work required |
| P4 `template-library` | `436:5310` / `436:5423` | Full discovery destination sharing catalog/selection state with Create |
| P4 `editor` | `463:6376` / `463:6473` | Existing concept B reference for the draft arrival state |

All nodes above were observed in the page inventory. Only `create`, `template`, and `template-library` screenshots were visually inspected in this planning turn. Presence does not establish approval or complete interaction coverage.

## 4. Context-specific journeys

| Entry | Required setup | Result |
| --- | --- | --- |
| First site, blank | Title and Create private draft | Existing first-site/home draft flow opens the saved page by stable ID |
| First site, template | Choose template; personalize name and review default pages | Independent private site drafts; open selected homepage editor |
| Preselected template | Personalize directly; preserve choice through sign-in | Same selected version and compatible settings reach the draft |
| Existing site, blank | New page title | Add one page to the current site; inherit site context |
| Existing site, page template | Choose one page composition; confirm title | Add a page without replacing the site or its homepage |
| Existing site, app | Choose eligible app; use default or entered title | Private app draft/configuration for that site |
| App-first person with no site | Preserve app intent; create a minimal private site first using the verified creation service | Continue into the selected app's configuration without a second discovery loop |

The app-first continuation is proposed integration work. Do not silently create a new platform workspace or promise an atomic site-plus-app operation that has not been implemented. If app creation fails after site creation, preserve that site and offer a retry for the app; do not create another site.

## 5. View A: choose a starting point

Suggested heading: **What would you like to create?** For an existing site, use **Add a page to [site name]** and make the site context visible. Reuse the implemented Studio shell and controls.

Make the title-only path immediately available, with **Create private draft** as its action and **Private until you publish** as the consequence. Add visual entry cards for **Use a template** and **Add an app page**. Keep **Choose layout and sections** as an optional control rather than an equally demanding default workflow. Let users browse useful examples immediately, without a questionnaire.

Method switching and the template catalog are states of this same View A. Do not insert a method-choice Continue screen before the catalog. Direct template entry opens the catalog immediately; choosing a template advances to View B. Optional preview opens from View A and returns to the preserved catalog state. Authentication may be required to save, but it resumes the same selection and does not add another setup questionnaire.

An optional **Ask AI** entry can offer prompts such as “Help me choose a template” or “I need a site for my design work.” It should be visible without making an empty chat box the whole screen. Opening it does not hide manual choices or reset the title.

On mobile, show a clear primary action, useful previews, and a compact starting-method selector. Do not place an enormous carousel or a large helper over the title and action. Preserve the page's scroll and current choice when closing a preview.

## 6. View B: make it yours

Show the selected template and a meaningful preview. The initial visible controls should be limited to:

1. A title/site name, with sensible editable defaults.
2. A short included-page summary and an optional **Choose pages** control.
3. **Create private draft**, with the selected scope and private result clear.

Theme selection may be a compact optional control using existing supported themes. Detailed layout and section choices live in a drawer or the editor. Apps are offered only when the user chose that branch or the template genuinely recommends them. Provider connections and public address setup are deferred to the moment they become useful.

The preview and page list describe the same selection. One included page must be the homepage when creating a site. Removing a page must update navigation and relevant links. Explain affected links only when there is a consequence; do not overwhelm the default case with technical notes.

For an existing site, inherit its theme and clearly name the destination. Do not show a site-wide theme switch as if it only affects one new page. Any optional site-wide change needs a separate explicit action describing its scope. Additive page creation preserves the existing homepage by default.

Capacity or feature restrictions appear before the final create action where knowable, with a working free/manual alternative when one exists. Browsing and previewing consume no page capacity. Do not invent premium badges or prices; use actual entitlement rules.

The user's edits survive moving between preview, optional controls, and the main form. Avoid a combined screen containing the entire template catalog, a theme customizer, an app marketplace, account connections, and a section editor.

## 7. Stage C: the draft is the result

After the server confirms creation, open the exact saved page in the editor. Show its private status and useful existing content. Use a lightweight optional checklist such as **Edit your introduction**, **Review sample content**, and **Preview your site**. Keep the primary editing task immediately usable.

Distinguish intentional demo content from user-authored facts. Existing sample copy must not imply a real booking service, commerce setup, testimonial, customer count, or connected account. Applying a template creates editable independent content; it does not publish or alter the source template.

No separate success screen is required. If the editor cannot load after creation, retain the successful draft ID and offer **Open draft again**. Do not resubmit the creation operation to recover navigation.

First publication must resolve and confirm a valid public destination under the actual routing contract. Reuse an existing claimed site address when adding pages; do not ask for it again. A new draft never claims an address or publishes. Handle availability checks are advisory until the server confirms the final claim.

## 8. AI helper contract

Reuse the current [PageForge assistant](https://github.com/yusufyilmz/devhub-showcase/blob/main/apps/my-dev-studio/views/pageforge/assistant.tsx). Its generation, cancellation, reviewed proposals, facts to confirm, application, dismissal, and error states provide the behavioral starting point. Integration throughout Create is new work; the finished Studio Chat screen remains unchanged.

| Context | Useful assistance | Explicit user control |
| --- | --- | --- |
| Discovery | Recommend matching templates with a short reason | Preview or choose a recommendation |
| Personalization | Suggest title, page set, and initial copy | Review changes and apply selected scope |
| Optional structure | Suggest an existing layout or sections | Compare and accept; preserve existing content |
| Editor | Improve selected text or a page | Existing review/apply/dismiss contract |

Use a compact helper entry on desktop and a dismissible sheet on mobile. Preserve the underlying manual screen and keyboard focus. “Always optional” means the manual path completes when AI is closed, unavailable, cancelled, failed, or out of quota.

AI proposals must not silently overwrite edits made during generation. Detect a stale proposal and let the user review or regenerate. Generating suggestions does not create drafts, reserve handles, connect accounts, spend page capacity, or publish. If a separate service charge or limit applies, use the actual service contract and disclose it before the paid action.

Do not silently translate customer content. Interface language and authored content language are separate. A requested translation is an explicit user action with review, not a side effect of choosing Türkçe in Studio.

## 9. Recovery and state coverage

| Case | Required behavior |
| --- | --- |
| Back/forward | Retain title, site context, selected template/version, pages, and compatible appearance choices |
| Sign-in interruption | Resume the same creation intent; keep private content and AI prompts out of URLs |
| Reload/resume | Explain what is saved versus unconfirmed; never label local-only state as server-saved |
| Double submit/network retry | Reuse the request identity and create one result |
| Failed save | Retain input, describe a useful recovery action, and avoid false success |
| Template changed before creation | Retain compatible user facts; explain replacement of incompatible selections |
| Template changed after editing | Preserve the existing draft and disclose affected content before applying |
| Stale template version | Keep selections, offer a compatible current version or alternative, and re-review changed pages |
| Capacity/paused account | Show the real restriction and safe route back; a failed single create/template transaction leaves no partial result. A later app-setup failure preserves an already confirmed site and retries only the app operation |
| Unsupported app | Explain availability; never present a functioning Add action for a placeholder |
| Layout switch | Preserve IDs/content; retain the existing confirmation before moving Aside content into Main |
| Handle availability | Show checking, available, taken, reserved/invalid, retry, and final-claim conflict states |

Do not persist sensitive proposal/source content to browser storage merely to implement resume. Reuse the current authenticated storage/security model and document any necessary extension. Store only safe catalog identifiers in navigation state; revalidate owner, version, capacity, and allowed redirects on the server.

## 10. Screen and prototype deliverables

Preserve originals. Work in a labelled Create exploration area and hand off GPT-selected completed versions to Opus. A state can be a small board or drawer specimen; it need not become another full product page.

- `create-start`: first-site and existing-site contexts, plus direct blank action.
- `create-personalize`: template, selected pages, default homepage, preview, optional appearance.
- `create-app-branch`: same site catalog and a private app draft/configuration outcome.
- `create-structure`: optional layout and section controls with content-preservation warning.
- `create-ai-helper`: closed/open, generating/cancelled, proposal, missing facts, applied/dismissed, unavailable/error, stale proposal.
- `create-recovery`: sign-in return, resume, duplicate prevention, save failure, created-but-editor-load-failed.
- `create-draft-open`: existing editor with private state and sample-content guidance.
- `publish-handle`: address setup reached from publication, preserving the original `handle` screen reference.

Prototype the complete blank, template, preselected-template, existing-page, and app branches. Include opening/closing AI, a failed save, and back navigation. Review at 1440 and 375, with 320/390/768 when acceptance or interaction warrants it; test Light, Dark, a supported alternate theme, long Turkish labels, keyboard navigation, focus restoration, and mobile keyboard/CTA visibility.

## 11. Code dependencies for the later implementation owner

The desired flow is not fully achieved by rearranging Figma screens. Re-read current source and scoped skills before implementation.

| Proposed behavior | Verified starting paths | Work required |
| --- | --- | --- |
| Preserve title-only shortcut | `apps/my-dev-studio/views/pageforge/create-page-form.tsx`; `apps/my-dev-studio/app/studio/sites/actions.ts` | Retain `createPageFromTitle`, request identity, stable draft IDs, context, and error handling |
| Template sites before public handle | `apps/my-dev-studio/app/studio/sites/templates/page.tsx`; `apps/my-dev-studio/app/studio/sites/actions.ts`; `packages/lib/src/repositories/pageforge/drafts.ts` | `applyStarter` and new-site template apply currently require a handle. Reconcile validation, service and underlying database operation before removing it from the shipped UI |
| AI creates site before address | `apps/my-dev-studio/views/pageforge/assistant.tsx`; trace its current apply service | Remove the same dependency consistently; preserve reviewed proposal, stale revision, owner, and atomicity checks |
| Template appearance/content language choices | `packages/lib/src/services/pageforge/templates.ts`; `packages/lib/src/schemas/page/pageforge.ts` | Instantiation currently uses `theme: system` and `language: en`. Wire supported choices deliberately; theme mode is not automatically a palette or a portfolio theme |
| Public seeded catalog and sign-in continuity | `apps/my-dev-studio/app/studio/sites/templates/page.tsx`; current auth and template-preview bindings | The inspected route calls `requirePageForgeBuilder()`. Public sample browsing is a proposed access/route addition, not existing behavior. Keep the authenticated route protected; expose only approved fictional catalog content through a separate read-only public surface. Owner-saved templates and private drafts remain authorized |
| Four layouts | `packages/ui/src/pageforge/layout-picker.tsx` | Use `flow`, `split-scroll`, `cover`, `gallery`; preserve placement migration confirmation |
| App branch | `apps/my-dev-studio/app/studio/sites/[siteId]/apps/page.tsx`; current app services | This list route is a coming-soon placeholder in the inspected source. Reconcile actual app readiness, persistence, permission and private-data contracts |
| Routes and context | `apps/my-dev-studio/app/studio/sites/new/page.tsx`; `apps/my-dev-studio/app/studio/sites/[siteId]/pages/new/page.tsx`; `apps/my-dev-studio/services/pageforge/builder-paths.ts` | Preserve first-site versus existing-site semantics, sign-in return, and stable ID navigation |

Do not guess a database function or migration filename. Trace the existing repository call and its tests first. Add any necessary contract/migration work to the implementation handoff, with compatibility for existing callers and documents.

Implement later in small steps: reproduce the meaningful behavioral gap with a targeted failing test; change the owning contract/service; run the test green; integrate the UI; then verify the complete journey. Existing `packages/lib/src/services/pageforge/templates.test.ts` is a known test starting point. Add coverage for title-only behavior, handle-free template/AI drafts, duplicate retries, invalid page subsets, capacity rollback, owner isolation, and stale proposals as applicable. UI placement stays within the current app/shared-package boundaries.

## 12. Acceptance, measurement, and validation

Design acceptance requires:

1. Blank creation reaches the editor from one title entry and one create action.
2. The normal template path has no more than two setup views; preselection skips duplicate choice.
3. Apps, AI, typography, connections, layouts, and public address setup are not universal creation gates.
4. The destination site, pages to create, private status, and final action are understandable.
5. Manual completion remains possible through every AI failure state.
6. Back/reload/auth/retry preserve or clearly recover the user's work.
7. Page subsets remain valid, with exactly one included homepage for a new site.
8. Existing-site additions preserve its current pages, theme, and homepage unless separately changed.
9. All known contract gaps remain labelled as pending until code and runtime evidence resolve them.

Later usability evaluation should ask representative users to create a portfolio, a restaurant site, and a new page in an existing site. Observe where they hesitate and whether they understand preview versus draft versus published state. Collect start, template selection, draft opened, first meaningful edit, and publication events segmented by entry method and new/existing site. Do not log prompts or private content. Establish a baseline before claiming time savings or retention improvement; do not manufacture a conversion target.

Future checks: `pnpm check:docs`, `pnpm check:links --no-external`, targeted tests, and current AGENTS.md gates. For a code PR, follow its required `pnpm check && pnpm test` and applicable build/browser checks. `pnpm test:e2e:studio` availability must be checked; root guidance currently flags browser testing limitations. Record blocked checks honestly. Update the relevant manual testing section and contents entry in `docs/testing/manual-testing.md` when implementation changes behavior.

## Completion evidence

Planning evidence: source/Notion inspection, Figma inventory, three original-screen screenshots, and a walkthrough of Once UI. Revised Figma prototypes, code changes, runtime tests, usability sessions, and approval are **Not run**. No branch or PR was created. Effects/foundations remain deferred.

## Current Figma evidence

The preferred Lead start views are [1440](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=545-16994) / [375](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=546-17049) and personalization is [1440](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=549-22645) / [375](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=549-23004). On the default pair, Private dining is switched off and hidden in the preview and default editor arrival. The homepage stays selected and has a disabled switch. The preview chip says “Draft preview,” leaving public address selection for publishing. The paired three-page state [1440](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=562-19682) / [375](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=562-19941) restores the optional navigation item and shows the updated page count.

Inspected desktop and mobile screenshots. Verified linked Switch properties and read back design hyperlinks from the Lead entry and existing template picker to personalization, from the blank action to a blank draft editor, from the default template action to the editor, and from Publish to address selection. The duplicate Continue action is hidden in the catalog state. Design links describe navigation. They do not prove saved state, keyboard focus, authentication, retries, or prototype playback.

Engineering still needs atomic handle-free template/AI draft creation, alternate homepage selection before excluding the current one, preview navigation based on the selected page IDs, and exact three-page editor arrival. `createPageFromTitle` already supports the title-only path. `applyStarter` still parses a handle and the AI apply interface still includes one.

On mobile, name and page settings and the Create action now precede the inline preview. Open full preview links to the matching restaurant preview. The blank route references [desktop](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=530-759) and [phone](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=530-797) draft outcomes that preserve the sample title “Seasonal evenings.” The optional three-page design still needs a matching saved editor outcome and runtime verification.

### Completion batch, 2026-12-06

- States added: AI out of quota and edit-during-generation `553:17492`; page limit, plan entitlement and created-with-destination `553:17724`; reserved and already-claimed address `553:17858`.
- Adding a page to an existing site `583:22716` / `583:22857`: inherits look and homepage, no theme controls, menu placement is separate.
- Design cards on Create start and template picker now show Use and Preview without hover (`545:16994` / `546:17049`, `549:19743` / `549:21651`).
- Not verified: keyboard order, focus, state retention through Back and sign-in, prototype playback.

## Execution checklist

- [ ] **C1.1** Reconcile originals, current approved work, creation contexts, source contracts, and active writers.
- [ ] **C1.2** Record the three-stage journey, two-view template path, blank shortcut, and old-screen mapping in the design area.
- [ ] **C2.1** Design first-site and existing-site Start states with a usable title-only action.
- [ ] **C2.2** Design personalization, page subset/homepage selection, inherited-site behavior, and meaningful previews.
- [ ] **C2.3** Complete the optional app, layout, and sections branches without creating universal setup gates.
- [x] **C2.4** Complete the optional AI helper and its review, cancel, dismiss, stale, unavailable, and error states.
- [ ] **C2.5** Complete editor arrival, resume, sign-in return, save failures, and retry recovery.
- [ ] **C2.6** Place public address setup in publishing and record the template/AI code dependency.
- [ ] **C3.1** Connect and review the five principal prototype journeys with responsive, keyboard, theme, and long-copy evidence.
- [ ] **C3.2** GPT records final UX choices; Opus checks technical acceptance and the user selects material changes. Preserve originals and record evidence.
- [ ] **C4.1** Later, verify current source and add meaningful failing tests for the approved contract changes.
- [ ] **C4.2** Later, implement template/AI handle deferral and safe option persistence with targeted passing evidence.
- [ ] **C4.3** Later, integrate creator/helper/app continuity and complete runtime, owner, retry, and publication verification.
- [ ] **C4.4** Later, update manual documentation and source tickets, run applicable gates, and report unverified dependencies.
