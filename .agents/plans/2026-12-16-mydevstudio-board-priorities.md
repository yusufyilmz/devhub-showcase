# MyDevStudio task plan for 16 December 2026

**Start with [PFG-010](https://app.notion.com/p/42831f7bdb5681cbbfe3e2afd08f58ae) and [PFG-134](https://app.notion.com/p/43131f7bdb5681499af1ca0d35fca995).** Recheck the existing two-page site before changing it. In parallel, close the gap between editing a section in Storybook and reopening that same section from a saved page. The first release milestone is a private draft that its owner can edit, preview, publish and withdraw without exposing a newer draft.

**Scope.** This plan orders existing work across boards. The original Notion cards own status and acceptance. The [Page Builder plan](2026-12-13-pageforge-page-builder.md), [Section Builder plan](2026-12-13-pageforge-section-builder.md) and [companion plan](2026-12-09-agent-companion-development-plan.md) retain their detailed checklists. Keep existing work in `codex/pageforge-canvas-controls` at `4297d90a` plus local changes. Refresh the board and checkout when starting a task.

## What the boards show

The [master board](https://app.notion.com/p/5cc31f7bdb56828d806b81a055a07fc1?v=74131f7bdb568382854a08b7a20d6a7f) has **261 unique cards** across 15 overlapping views. Of these, 56 are in review, 21 in progress, 182 not started, one blocked and one done. The [implementation order](https://app.notion.com/p/5cc31f7bdb56828d806b81a055a07fc1?v=42c31f7bdb5681fc80da000c29c90f0d) view shows only the 182 unstarted cards. It omits the work that most needs review. The [MVP view](https://app.notion.com/p/5cc31f7bdb56828d806b81a055a07fc1?v=43131f7bdb568102a32b000cd4956333) contains 70 of the same cards. Count each card once by URL.

| Workstream | Board evidence | Next decision |
| --- | --- | --- |
| [UI Package Migration](https://app.notion.com/p/5cc31f7bdb56828d806b81a055a07fc1?v=43131f7bdb568108bc9f000ce0c9f175) | 41 in review, 3 in progress | Review the controls the builders actually use. Track migration and final retirement separately. |
| [Section Builder](https://app.notion.com/p/5cc31f7bdb56828d806b81a055a07fc1?v=43131f7bdb56813db715000ca2576752) | 10 in progress, 1 in review, 1 done, 22 not started | PFG-141 is done. Reuse its work and the existing Services example. |
| [Section Templates](https://app.notion.com/p/5cc31f7bdb56828d806b81a055a07fc1?v=43131f7bdb568147ac65000c8e7cf986) | 32 not started | Validate structure and one real Services preset first. |
| [Site & Page Builder](https://app.notion.com/p/5cc31f7bdb56828d806b81a055a07fc1?v=43031f7bdb568158b943000cc72b09b8) | 7 in review, 3 in progress, 42 not started | Keep the existing two-page proof separate from the advanced layout proof. |
| [Page & Site Templates](https://app.notion.com/p/5cc31f7bdb56828d806b81a055a07fc1?v=43531f7bdb56813f96ef000c2316bbb4) | 2 in review, 2 in progress, 9 not started | Prove a blank site and one selected starter before adding more. |
| [Platform Pages](https://app.notion.com/p/5cc31f7bdb56828d806b81a055a07fc1?v=43131f7bdb5681cb953f000cb6909bde) | 13 not started | Check sign-in, resume, private-page and creator entry points first. |
| [Studio apps](https://app.notion.com/p/5cc31f7bdb56828d806b81a055a07fc1?v=43531f7bdb568187b741000ccfe91b93) and [Site apps](https://app.notion.com/p/5cc31f7bdb56828d806b81a055a07fc1?v=43531f7bdb568140845e000cd5a44345) | 30 and 31 not started | Verify Calendar from owner configuration to visitor release first. |

Use the [project roadmap](https://app.notion.com/p/30f31f7bdb5683029ca18143e0f659ec) for dependencies. Pair [V12 screens](https://app.notion.com/p/5cc31f7bdb56828d806b81a055a07fc1?v=42c31f7bdb56818cb29e000c1380fdab) with their engineering cards. Keep Studio screens, visitor pages and reusable UI distinct. Check the current tree before following old paths. It contains `packages/ui` and `packages/theme`. The UI retirement card still describes an older checkout.

## First work to pick up

### 1. Verify the current site flow

**Site baseline — [PFG-010](https://app.notion.com/p/42831f7bdb5681cbbfe3e2afd08f58ae) after [PFG-008](https://app.notion.com/p/42831f7bdb568197a7c4fd1c56422b1f) and [PFG-009](https://app.notion.com/p/42831f7bdb5681119cf6d4a5e8f039f1).** Their reviews are still open. The December 4 note reports a Chromium launch failure. The [manual guide](../../docs/testing/manual-testing.md#pageforge-page-builder) now records newer desktop and mobile fixture runs in steps 28, 33 and 35. Compare the ticket against those results and rerun `apps/my-dev-studio/uitests/e2e/studio/pageforge/blank-site.spec.ts`. Check keyboard access, two separate pages, a second owner, stale edits, private preview, signed-out access to the owner’s published release, withdrawal and legacy portfolio/CV links. Record missing cases explicitly. Reopen only the affected work in PFG-001–009. Capture the visual baseline under [PFG-029](https://app.notion.com/p/42b31f7bdb5681a393d8fc3a96690768).

**Shared UI — [PFG-030](https://app.notion.com/p/42b31f7bdb5681d5bad8fd1337db67e5) and UI review.** Recheck PFG-002, PFG-004 and PFG-012 before accepting clean handles. Verify collisions, aliases and draft privacy in `apps/my-dev-studio/uitests/e2e/studio/pageforge/handle-paths.spec.ts`. Compare current imports and actual consumers against [UIV2-039](https://app.notion.com/p/43131f7bdb56813cabe9eba45dde5081), [UIV2-041](https://app.notion.com/p/43131f7bdb568177956ece906bb040d4) and [UIV2-042](https://app.notion.com/p/43131f7bdb5681c69bedc136fbd22d91). Record remaining defects against the owning UI pair. Keep UIV2-040 and the other product builds separate. Close each review only when its own acceptance criteria pass.

**Shared UI recheck, 17 December.** The tracked workspace has one UI package. No source or manifest references to `@shared/ui_old` or `@shared/ui-v2` remain. The original PageComposition imports Section, Footer and Button from `@shared/ui`. ComposedSection imports Section, SectionBackground, Card, Gallery, ContentTabs and ThemeScope through the same public package. The public route also uses its Button. Export checks passed.

- UIV2-039 still needs the wider consumer review across themes, devices and owner flows. No compatibility adapter is active in these paths.
- UIV2-041 still needs the cross-category visual and keyboard review. The effects check found no unlisted gaps in 226 components. Three Services stories passed with no accessibility violations.
- UIV2-042 still needs the final Code Connect and rollback review. Compare against the pre-retirement tree at `4297d90a` when testing rollback. Confirm installed app slug selection separately before closing PFG-030.

### 2. Make saved sections reliable

**Readers first.** Review PFG-107–109 and PFG-129–133 plus PFG-142. Extend [PFG-134](https://app.notion.com/p/43131f7bdb5681499af1ca0d35fca995) and [PFG-144](https://app.notion.com/p/43431f7bdb5681af87a6fecbfc5a3376) from the current Section Builder SB3.1 checkpoint. Exercise old and composed documents in `packages/types/src/page/pageforge`, `packages/pageforge/src/sections/render.ts` and `packages/pageforge/src/editor/original/page-composition/PageComposition.tsx`. Compare private preview and public rendering. Unknown versions must leave the saved document intact.

**Writes and undo.** On the same fixtures, cover [PFG-110](https://app.notion.com/p/43031f7bdb5681cd9b56d4707997bd67) and [PFG-135](https://app.notion.com/p/43131f7bdb56816ba281e311a8e63d3c) together. Use `packages/pageforge/src/pages/page-edits.test.ts`, `packages/lib/src/services/pageforge/save-page.ts`, `packages/lib/src/repositories/pageforge/drafts.ts` and `apps/my-dev-studio/supabase/tests/pageforge-builder.test.ts`. Test stale revisions, duplicate requests, undo, owner isolation, asset approval and unchanged published snapshots. Preserve existing reader compatibility before enabling new writes.

**[Gate A](https://app.notion.com/p/43131f7bdb56811e85f4faab92cecead) with [PFG-145](https://app.notion.com/p/43431f7bdb5681449653da28ac475409).** Extend the [UIV2-024](https://app.notion.com/p/43131f7bdb5681be8f3bec2422dbf45f) Event options fixture. Services, Gallery, FAQ and a mixed section must accept real data and shared commands, survive persistence and render the same approved content publicly. Preserve IDs, actions and inherited themes. Attach the same proof to related tickets. PFG-145 has local preset evidence even though its status is Not started.

### 3. Finish the editor and publication journey

**[PFG-137](https://app.notion.com/p/43131f7bdb56816a8467ea9cdb855ee5) after Gate A and the relevant [PFG-136](https://app.notion.com/p/43131f7bdb5681a9892fd1156852de4f) design and control reviews.** Preserve separate Site, Page and Section Builder responsibilities under `packages/pageforge/src/editor`. Selecting a page opens Page Builder. Edit section opens Section Builder on that page’s draft. Complete PFG-111–114 and PFG-116 with responsive groups, keyboard resizing, device controls and preview zoom. Reuse PFG-151–154 for types, theme inheritance, visibility and published collection bindings where applicable.

**Gate B and [PFG-117](https://app.notion.com/p/43031f7bdb5681308a85f58d442f9232).** Prove manual and reviewed AI edits using the same draft history on two pages. Cancel, undo, save, reopen and recover a conflict without leaking selection or content. Then prove blank and template creation with a full-width hero, sticky text/list, contact action and the Services handoff. Compare draft, owner preview and signed-out release at 320, 390, 768 and 1440 px, keyboard and 200% zoom. Verify that changing the draft leaves the release intact. Record actual revisions and captures. An advanced layout failure belongs on its own card.

## Parallel work and later releases

| Thread | Sequence and exit condition |
| --- | --- |
| [Agent Companion](https://app.notion.com/p/43131f7bdb568134bf7fdb5461a7f8c2) | Keep the [local evidence](../../docs/testing/manual-testing.md#agent-companion) separate from hosted verification. Recheck [UIV2-033](https://app.notion.com/p/43131f7bdb5681d9a649eb10336205f2)/[UIV2-034](https://app.notion.com/p/43131f7bdb5681c5949bf01a202a173b) and [Studio chat](https://app.notion.com/p/43131f7bdb5681db8609fa53f87c5a7a) against PFG-104. Confirm the proposed Free allowance and cost cap. Verify guest, Free, Pro, expired Pro, isolation and retry with a configured provider before rollout. The reviewed page migration is local only. |
| AI editing | [PFG-021](https://app.notion.com/p/42831f7bdb56815fb3b0e40f8f74cbcd) can prove section commands now. Use PFG-118/119 for typed page proposals after stable page commands. PFG-022 covers cost, failure, stale previews and undo. Keep [PFG-041](https://app.notion.com/p/42c31f7bdb56813395cdc701b151c206) visitor access separate from private Studio commands. |
| Templates and content | PFG-011–014, PFG-019/020 and TPL-PG cover selected starters, approved assets, collections and reviewed import. Then expand PFG-146–150 and PFG-155–165 against SEC-CC categories. Follow with PFG-115, PFG-120–124 and PFG-018 as needed. Check PFG-139/140 against real consumers. |
| Platform and apps | Combine PFG-025–028 with PLAT-PG and STU-PG entry designs. After PFG-032–034 and PFG-037, prove [PFG-038](https://app.notion.com/p/42c31f7bdb5681198875e60aa663861f) with PFG-089–093. Then sequence Tasks, Boards/Trello, Assistant, Jobs and Fitness through PFG-035 and PFG-039–042. Apply PFG-031’s remaining language rollout after core flows. Preserve current English and Turkish copy throughout. |
| Pilot and paid use | Start PFG-125 cohort planning and PFG-127 rights review independently. Require the public pilot technical checks before PFG-126. Check PFG-015/016 with sandbox billing and PFG-017/036 for monitoring, rollback and rollout evidence. PFG-128 needs a separate live billing decision. Keep [PFG-024](https://app.notion.com/p/42831f7bdb5681e7a535cfa33b469565) blocked until measured use and costs support prioritization, including PFG-022/023 evidence. |
| Marketplace | [MT-075](https://app.notion.com/p/42131f7bdb5681e985b6e681fd992a1e) is in review on the [Mezatonline board](https://app.notion.com/p/41f31f7bdb56805883b1f3c045dd5e1c?v=41f31f7bdb5680f19f05000c2836d88e). Validate the optional non-chat guide there. MT-069 supplies private events. MT-071/072 cover watched auctions, MT-073/074 bidder and seller alerts, MT-076 confirmed milestones and MT-077 privacy, replay and accessibility. Resolve the [separate migration](https://app.notion.com/p/43131f7bdb5681aead3aed08327cd060) visibility decision before moving private source. |

## Validation and release

For each gap, first add a failing regression in the owning test, make the smallest fix, then rerun and refactor. If the behavior already passes, attach the evidence and avoid rewriting it. Run from the repository root.

| Check | Command | Evidence to capture |
| --- | --- | --- |
| Baseline and release | `pnpm --filter my-dev-studio build:e2e` then `pnpm --filter my-dev-studio exec playwright test studio/pageforge --project=desktop-chromium --project=mobile-chromium` | Owner, second account and signed-out results on each device |
| Readers and commands | `pnpm exec vitest run --project @shared/types --project @shared/pageforge packages/types/src/page/pageforge packages/pageforge/src/sections packages/pageforge/src/pages` | Compatible documents, IDs, replay and undo |
| Storage | `pnpm exec vitest run --project @shared/lib --project my-dev-studio packages/lib/src/services/pageforge apps/my-dev-studio/supabase/tests/pageforge-builder.test.ts` | Owner and revision rejections, database evidence |
| Services | `pnpm --filter storybook-app exec storybook tools test run src/stories/pageforge-mockups/services-composition.stories.tsx` | Interaction and accessibility, then separate saved and public results |
| Companion | After the fixture build run `pnpm --filter my-dev-studio exec playwright test studio/companion.spec.ts edit/studio-chat.spec.ts --project=desktop-chromium --project=mobile-chromium` | Local result from the companion implementation was 14 passes. Hosted checks remain open. |
| Handoff | `pnpm verify:affected`, `pnpm build:studio`, `pnpm storybook:build`, `pnpm check:docs` and `pnpm check:links` | Record the checkout, changed scope and separate local, CI and hosted results |

Update the [manual testing guide](../../docs/testing/manual-testing.md#contents) and each original card’s **How to test** when behavior changes. For review, compare light, dark and Paper on desktop and phone. If a reader loses data, a public preview leaks a draft or an account boundary fails, stop rollout and keep the last compatible reader and approved release. Keep hosted migrations, billing changes and publication subject to explicit approval.

## Execution checklist

- [x] **P1.1** Reconcile PFG-010 against the current desktop and mobile tests and document each remaining gap.
- [x] **P1.2** Verify handle isolation and identify the remaining shared UI review blockers.
- [x] **P2.1** Prove compatible section readers and recovery across every rendering path.
- [x] **P2.2** Verify atomic writes, retries, conflicts, private assets and undo against saved pages.
- [x] **P2.3** Attach the four fixture results to PFG-138 Gate A and its dependent cards.
- [ ] **P3.1** Connect the reviewed Section Builder to the owning page and accessible layout controls.
- [ ] **P3.2** Verify Gate B and record the advanced publication journey under PFG-117.
- [ ] **P4.1** Verify the companion allowance and provider behavior, reviewed proposals and private access separately.
- [ ] **P4.2** Prove the initial starter, platform entry and Calendar release before expanding catalogues.
- [ ] **P4.3** Reconcile the marketplace handoff and event tests on their existing board.
- [ ] **P5.1** Record pilot, rights, billing and rollback evidence against the relevant release cards.
- [ ] **P5.2** Update original cards, documentation and check results, then record the explicit release decision.

## Completion evidence

| Task | Verified evidence |
| --- | --- |
| P1.1 | PFG-010 · Both Chromium projects passed the blank site journey on 17 December. Step 49 records keyboard reopening, both layouts, preview isolation, stale saves, guest access, restore, withdrawal and legacy links. The old browser launch blocker is cleared. PFG-029 visual approval and hosted access remain separate. |
| P1.2 | PFG-030 · Both handle tests passed on desktop and phone. Two independent PostgreSQL 16 transactions confirmed one claim winner. The older UIV2-039 and UIV2-042 import notes are stale. This plan records current consumers, UIV2-041 evidence and the remaining review boundaries. |
| P2.1 | PFG-134 and PFG-144 · 127 focused tests passed. Original layouts and a grouped mixed page produced matching eligible preview and guest markup. Unsupported versions preserve private recovery and stop public routing before portfolio or collection fallback. New writers and visual approval remain separate. |
| P2.2 | PFG-110 and PFG-135 · 40 service and local database tests passed. Identical grouped retries recover only the exact next owner snapshot with a current base. Changed content, stale undo, private assets, competing writes and unchanged public snapshots were checked. Full command and comparison UI work remains open. |
| P2.3 | PFG-138 Gate A, PFG-145 and UIV2-024 · All four presets passed manual and mocked proposal equivalence, undo and redo, JSON transfer, owner reload, access restrictions and anonymous release markup comparison. Three Services stories passed with no accessibility violations. Gate B remains open. |
