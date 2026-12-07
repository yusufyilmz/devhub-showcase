# MyDevStudio: remaining app-page design and review

> **Current ownership (2026-12-06, user handoff).** Claude Sonnet owns design creation, refinement, technical review and engineering handoff, superseding earlier assignments. Approvals and deferred foundations are unchanged. See the [lead handoff](2026-12-05-figma-lead-handoff.md).

**v6 owner:** GPT Work leads final UX and verified gap completion; Opus checks technical acceptance. Sonnet is a creative specialist only where GPT identifies a real unmet need. The existing Sonnet concept B boards and separate GPT Work Fitness reference remain evidence, not mandatory redesign inputs. Use the [current Figma review](2026-12-07-figma-final-review-plan.md).

**Date:** 2026-12-05  
**Status:** Planning only. Existing boards were inventoried; this document does not approve their design, behavior, code, or runtime verification.  
**Priority:** Template pages first, Create/onboarding second, editor and app-page gaps third.  
**Goal:** Complete the missing states and connected journeys around existing app designs while preserving approved work.

Read with the [historical program](https://github.com/yusufyilmz/devhub-showcase/blob/5cfa8f6532de65c9e20d56d117a791d250241da4/.agents/plans/2026-12-05-figma-templates-create-program.md), [Create/onboarding plan](2026-12-05-figma-create-onboarding.md), [historical template plan](https://github.com/yusufyilmz/devhub-showcase/blob/5cfa8f6532de65c9e20d56d117a791d250241da4/.agents/plans/2026-12-05-figma-template-experience.md), [supplemental inventory](2026-12-05-figma-templates-create-inventory.json), and [source evidence](../../docs/references/figma-next/2026-12-05-source-evidence.md).

## Current evidence and scope

All **21 original P5 screen IDs** have Sonnet concept B desktop and mobile boards on the [Pages canvas](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=103-314). Their presence is observed. Individual review, approval, and runtime status remain to be reconciled with current local plans and reviewer evidence. Do not describe this inventory as 21 missing pages or assume every board needs redesign.

Preserve all originals and approved Fitness work. Two additional references require reconciliation before a Fitness edit: [GPT Work Fitness section 444:4798](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=444-4798), containing five items, and [Sonnet Fitness storyboard 469:11713](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=469-11713). Neither automatically supersedes the other.

The original 64-screen inventory stays unchanged. New interaction states belong to their existing screen record; new product screens need explicit supplemental IDs. Effects/foundations work remains deferred. Do not migrate glows, normalize shadows, choose the serif implementation, or republish shared masters in this workstream.

## Observed P5 board inventory

Links identify existing evidence, not approval. Columns are desktop and mobile.

| V12 screen ID | Desktop | Mobile |
| --- | --- | --- |
| `site-app-library` | [464:5826](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-5826) | [464:6005](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-6005) |
| `site-app-settings` | [464:6184](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-6184) | [464:6233](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-6233) |
| `site-tasks` | [464:6276](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-6276) | [464:6364](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-6364) |
| `site-tasks-week` | [464:6448](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-6448) | [464:6512](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-6512) |
| `site-fitness` | [464:6576](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-6576) | [464:6659](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-6659) |
| `site-fitness-week` | [464:6740](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-6740) | [464:6803](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-6803) |
| `site-workout` | [464:6866](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-6866) | [464:6957](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-6957) |
| `site-meal` | [464:7046](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-7046) | [464:7111](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-7111) |
| `site-reminders` | [464:7176](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-7176) | [464:7235](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-7235) |
| `site-fitness-demo` | [464:7294](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-7294) | [464:7337](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-7337) |
| `site-calendar` | [464:7380](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-7380) | [464:7447](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-7447) |
| `site-calendar-draft` | [464:7514](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-7514) | [464:7616](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-7616) |
| `site-calendar-visitor` | [464:7712](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-7712) | [464:7775](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-7775) |
| `site-calendar-review` | [464:7838](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-7838) | [464:7899](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-7899) |
| `site-calendar-published` | [464:7960](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-7960) | [464:8023](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-8023) |
| `site-app-draft` | [464:8086](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-8086) | [464:8137](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-8137) |
| `site-boards` | [464:8188](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-8188) | [464:8264](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-8264) |
| `site-board` | [464:8340](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-8340) | [464:8392](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-8392) |
| `site-access` | [464:8444](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-8444) | [464:8479](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-8479) |
| `site-assistant` | [464:8514](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-8514) | [464:8586](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-8586) |
| `site-jobs` | [464:8658](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-8658) | [464:8714](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-8714) |

## Establish the actual remaining work

Create one reconciliation row per screen with separate columns for **board presence, design completion, review verdict, user approval, code mapping, runtime verification, owner, and evidence**. Unknown is a valid status. Keep existing checked tasks and links; the remote plans' unchecked boxes do not override newer local progress.

Match originals to review copies using comments, screenshots, and explicit acceptance. Accepted designs receive a targeted regression check when shared components change. Unverified boards receive review. Documented gaps receive bounded edits on named review copies. Preserve original node IDs.

Use this order unless approved evidence changes what remains: common app creation and access, Calendar, Tasks, Board, Jobs, then Fitness deltas. Assistant receives an integration review using the already finished chat experience. Do not keep lower-priority design work moving on the same nodes while Template or Create agents need them.

## Shared creation and configuration contract

Reuse the selected site context from Create. The catalog offers six types: Calendar, Tasks, Fitness, Board, Assistant, and Jobs. Choosing a type starts one private app draft in that site, with an editable title and suggested slug. It does not create another workspace, publish a page, or connect an account automatically.

The common surfaces must distinguish:

- Catalog selection, existing installation, and an unavailable integration.
- New draft, saved draft, unsaved edits, live release, and changes since release.
- Sample data, manually entered data, connected private data, and an explicitly curated public projection.
- Public visibility, inclusion in navigation, and source permissions.
- Loading, empty, failed save, expired connection, unauthorized access, and retry without duplicate creation.

Keep app-specific configuration after the useful private draft exists when the data contract allows it. A Calendar permission or publication review cannot be removed to make a step counter shorter. Provide a clear route back to the editor and preserve context through sign-in.

Optional AI may explain choices or propose draft changes. Applying a reviewed proposal remains explicit. AI unavailability leaves manual creation usable. Reuse the existing chat UI and review contract.

## Family-specific gaps to inspect

### Calendar: source and publication clarity

Review the complete chain: catalog → private draft → source selection → owner preview → visitor preview → release review → published snapshot. Connected calendar content stays private. Public mode uses selected, curated events and requires a nonempty selection. The review must identify the exact events and fields that will publish.

Show timezone clearly, using Europe/Madrid in the supplied sample. Cover no events, connection expired, an invalid or colliding path, and withdrawn events. After publishing, change a draft event and demonstrate that the visitor still sees the previous snapshot until another release. Owner and visitor previews must never share private-only controls or unapproved data.

### Tasks: usable completion and editing

Check Today and Week against the same records. Include overdue, completed, empty, loading, save failure, and long-title states. Specify quick add, edit, cancel, completion, and focus return. Completion must not unexpectedly remove the keyboard user's focus. Mobile Week needs a readable agenda alternative; do not compress seven desktop columns into a narrow screen. General tasks remain independent of Fitness.

### Board: movement without dependence on dragging

Reconcile directory selection, empty board, populated columns, card detail, and source access. Distinguish native content from connected Trello content. Include a keyboard and menu action for moving a card, named destinations, success feedback, focus restoration, and a touch interaction that works without precise dragging. A stale or forbidden update preserves the user's work and explains recovery. Long columns and empty columns remain navigable on mobile.

### Jobs: separate private tracking and public listings

The private application tracker may show personal notes, contacts, stages, and saved applications only to authorized users. A public jobs page uses a separate curated listing. Review missing, closed, and expired opportunities, empty filters, and external application links. A template or public preview must not imply that applying sends an application through MyDevStudio unless that capability is verified.

### Fitness: preserve the accepted direction

Reconcile Today, Week, workout, meal, reminders, and public sample against the existing Fitness references before editing. Work only on verified gaps: empty and saved states, completion, rescheduling, permission failures, long names, narrow layouts, and cross-screen navigation. Preserve shared record identity between views. Reminder settings stay private. The public demo uses fictional sample data.

This is interface planning, not personal exercise or nutrition advice. Do not generate new health recommendations, change the user's program, or connect private health data to make a mockup realistic.

### Assistant and access: reuse finished behavior

Check app scope, permitted context, empty conversations, generation failure, cancellation, and return navigation. Public visitor chat and private workspace assistant use separate allowed context. Preserve the finished chat components and their established controls. The access gate provides a safe sign-in-and-resume path without revealing protected titles, content, or membership details.

## Design, review, and code handoff

Use linked sections, shared shells, semantic variables, text styles, icons, and controls. Record component gaps; preserve linked instances. Stack each family's originals and review versions vertically, with consistent desktop/mobile ordering.

Review at 1440 and 375; add 768 when behavior changes. Cover light, dark, and a relevant alternate theme, long Turkish labels, keyboard focus, touch targets, and reduced motion. Check the meaningful interaction states, not every possible theme/state Cartesian combination.

For each completed delta, attach before/after screenshots, node links, source mapping, a clear review verdict, and any unresolved runtime gap. Distinguish static Figma state, functioning prototype, and tested application behavior. A screenshot does not verify saving, authorization, dragging, or release isolation.

## Current code evidence and future verification

The installed-app route is currently a placeholder: `apps/my-dev-studio/app/studio/sites/[siteId]/apps/page.tsx`. This is a source finding, not a statement that all associated Figma work is missing.

Relevant existing integration paths:

- `apps/my-dev-studio/views/pageforge/create-page-form.tsx`
- `apps/my-dev-studio/app/studio/sites/actions.ts`
- `apps/my-dev-studio/services/pageforge/builder-paths.ts`
- `apps/my-dev-studio/views/pageforge/assistant.tsx`
- `packages/lib/src/repositories/pageforge/drafts.ts`
- `packages/lib/src/schemas/page/pageforge.ts`

Read current root/scoped AGENTS instructions and applicable package skills before implementation. Confirm actual exports and app contracts; do not infer a production app integration from an authored-page schema.

| Verification | Future procedure | Current result |
| --- | --- | --- |
| Planning documents | `pnpm check:docs`; `pnpm check:links --no-external` in the selected checkout | Not run |
| Changed behavior | Discover existing tests, add meaningful failing cases, run the targeted command, implement, rerun | Not run |
| Repository gates when implementing | `pnpm check`; `pnpm test`; applicable `pnpm build:studio` | Not run |
| Browser journeys | `pnpm test:e2e:studio` if configured, plus named owner/visitor journeys and screenshots | Not run |
| Real integrations | Verify only in an authorized test environment; distinguish fixtures from provider behavior | Not run |

Root repository instructions currently flag E2E as not working. Inspect current configuration and record a blocker if it remains unavailable. Do not invent test files or claim any command passed from this plan.

## Sources and completion evidence

Source references: [product model](https://github.com/yusufyilmz/devhub-showcase/blob/main/.agents/skills/mydevstudio-product-direction/references/product-model.md), [original V12 inventory](https://github.com/yusufyilmz/devhub-showcase/blob/main/.agents/plans/2026-12-05-figma-v12-screen-inventory.json), [current app-list placeholder](https://github.com/yusufyilmz/devhub-showcase/blob/main/apps/my-dev-studio/app/studio/sites/%5BsiteId%5D/apps/page.tsx), and the Figma links above.

Maintain completion evidence in each task's record: actual artifact or command, environment, reviewer, result, and remaining limitation. Planning creates no release approval. No code change, test pass, Figma refinement, publish, or deployment is claimed here.

## Current Figma evidence

The [Lead shared state board](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=555-23047) now states that app publication exposes only explicitly approved content and that connected sources and private records stay private. The offline example tells users to reconnect, check their last saved state, and return to the site. It no longer promises automatic saving or sync. Rendered and inspected the changed board. App-specific Calendar, Tasks, Board, Jobs, Fitness, Assistant and access acceptance remains open.

- **Calendar.** The [visitor preview](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-7712) and [published phone snapshot](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-8023) exclude private Tasks and Fitness and omit Calendar from the site menu when it is off. The [release review](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-7838) names the public fields and Europe/Madrid timezone. The zero-selection views [1440](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=569-18450) and [375](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=569-18512) disable the linked Publish action and return to event selection. Read back the Figma links across configuration, visitor preview, review and published snapshot. Expired provider, withdrawal, and runtime access checks remain open.
- **Tasks.** The linked checkbox agrees with the completed label on [desktop Today](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-6276) and [phone Today](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-6364). The [desktop week](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-6448) and [mobile agenda](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-6512) show the same four Wednesday tasks and times. Inspected full frames and fixed desktop clipping. Editing and focus restoration still require behavior checks.
- **Board.** Card movement uses the existing NativeSelect linked variants `240:4121` and `240:4125` on [desktop](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=570-18502) and [phone](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=570-18520), with pending, [retry](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=570-18554), success, and permission states. The Trello workspace already offers Move to list; wiring it into site Board and testing focus restoration remain necessary.
- **Jobs.** The [desktop](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=571-18546) and [phone](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=571-18579) visitor previews show curated sample listings with open and closed states. The Studio toolbar is outside the public listing content, and navigation to the private tracker is a design reference. The external sample opens example.com. Source access, filtering, and publication require runtime verification.

### Completion batch, 2026-12-06

- State boards: Calendar `583:24426`, Tasks `583:24528`, Boards `583:24628`, Fitness `583:24724`, Jobs `583:24794`, Assistant and access `583:24864`.
- Read Fitness text across the six screens: strength session (five exercises), quinoa bowl lunch at 12:30 and the sample demo agree. Lunch reminder is 11:30, an hour before the meal.
- These are static state illustrations. Reuse of Calendar and Trello section masters on these boards, runtime access and provider behaviour remain open.

## Execution checklist

- [x] **A1.1** Reconcile all 21 observed board pairs with local progress and separate design, review, approval, code, and runtime evidence. — evidence: 64-screen disposition in `2026-12-05-figma-v12-pages-gpt-review.md` (2026-12-06).
- [ ] **A1.2** Identify approved Fitness references and protected originals; assign owners to verified gaps without concurrent node edits.
- [ ] **A2.1** Align app catalog and private draft creation with the updated Create flow and selected site context.
- [x] **A2.2** Complete shared draft, source, permission, retry, save, and access states where evidence shows a gap.
- [ ] **A3.1** Review and complete Calendar curation, owner/visitor previews, release review, and draft-versus-live states.
- [ ] **A3.2** Review and complete Tasks Today/Week editing, completion, focus, and mobile agenda states.
- [ ] **A3.3** Review and complete Board source access, card movement alternatives, focus recovery, and mobile states.
- [ ] **A3.4** Review and complete Jobs private tracker and curated public listing boundaries and failures.
- [ ] **A3.5** Apply only documented Fitness deltas after reconciling existing approved designs.
- [ ] **A3.6** Review Assistant and access integration using the finished chat experience and correct context boundaries.
- [ ] **A4.1** Capture responsive/theme/locale evidence for changed boards and complete independent design review.
- [ ] **A4.2** Record exact implementation gaps, real future test commands, blockers, and approval evidence without changing the original 64-screen inventory.
