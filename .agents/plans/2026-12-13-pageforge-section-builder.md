# PageForge Section Builder implementation plan

**Status:** Built, except the two open tasks below. Trimmed on 24 December 2026; the full history is in git. New editor work belongs in the [builder plan](2026-12-24-easy-builder-and-ai.md).

**Goal:** An owner starts blank or from a preset, edits a section, undoes, saves, reopens it and sees the same approved content on the published site.

**Where to look:** [section contract](../../packages/pageforge/docs/section-contract.md), [surfaces](../../packages/pageforge/docs/section-surfaces.md), [migration register](../../packages/pageforge/docs/section-builder-inventory.md) and [manual checks](../../docs/testing/manual-testing.md#pageforge-section-authoring).

## Open work

Both tasks are too large for one session. Take one ticket at a time and record it on that ticket. The builder plan pauses category work beyond what its starters need.

- **SB5.1:** compare one category with its original designs. The tickets are in [Template adoption](#template-adoption).
- **SB5.2:** finish the remaining migration rows, workspace checks, manual guides and rollout readiness.
- **Left from Gate A, 16 December. Check whether each is still true first:**
  - old portfolio, clone, template and transfer paths
  - the source picker and card-title binding for PFG-154
  - lost responses and concurrent edits before new writers are enabled
  - hosted checks and visual approval

## Rules to keep

- Ship readers before writers. Test older text, v1, Services JSON, mixed pages, old portfolios and past releases.
- Never rewrite a past release. Roll back by pausing new writes and keeping both readers.
- One save has one expected revision and one request ID. Retry the same payload with the same ID. Reject stale revisions and other owners.
- A new image field must pass through `private.pageforge_section_asset_ids`. Keep it in line with `site_sections_document_check` and `save_site_page`.
- Hosted migrations, deployment, publication and removal of old code each need approval.

## Hosted migrations

The hosted database gave these its own timestamps. Check names and definitions before any replay.

| Repository migration                                | Hosted version   |
| --------------------------------------------------- | ---------------- |
| `20261217120000_pageforge_release_privacy`          | `20261219122542` |
| `20261218090000_pageforge_section_contract`         | `20261219122551` |
| `20261219122702_pageforge_section_layouts`          | `20261219123203` |
| `20261219124917_pageforge_historical_group_targets` | `20261219125217` |

## Facts worth keeping

- The register covers 79 families, 142 original masters and 189 catalog entries. All 189 passed local database round trips.
- Rename, two-page editing, presets, conflict recovery and collection withdrawal passed local browser checks. AI answers were simulated.
- Marketplace work moved to the separate Mezatonline backlog as MT-127, MT-128 and MT-129.

## Template adoption

| Ticket | Acceptance focus |
| --- | --- |
| [PFG-145](https://app.notion.com/p/43431f7bdb5681449653da28ac475409) Services | Extend the pilot to 17 compositions. Verify layout switching, missing media, accordion, tabs and carousel. |
| [PFG-146](https://app.notion.com/p/43431f7bdb568134a879ed437476d017) Features | Six compositions across two layouts. Preserve feature IDs, long text and image fit. |
| [PFG-147](https://app.notion.com/p/43431f7bdb56816f9cbeddf47a379ff5) Pricing & Plans | 18 distinct compositions plus two shared Services recipes counted once. Verify money, intervals, comparisons, disabled actions and featured-only shimmer. |
| [PFG-148](https://app.notion.com/p/43431f7bdb5681dfa41cf656f24893cc) Identity & Text | 44 compositions across Hero, About and Team. Preserve optional profile fields, people order, image fallbacks, destinations, motion controls and countdown behavior. |
| [PFG-143](https://app.notion.com/p/43131f7bdb5681a3a982d2c1224708d1) reusable bodies | Add Quote, Facts, Metrics, Steps and Timeline as matched consumers need them. Preserve semantics and provenance. Verify two consumers per family or record a specific exception. |
| [PFG-149](https://app.notion.com/p/43431f7bdb568197a5e3c979d5ef10de) Portfolio & Resume | 22 presets and 66 responsive examples. Preserve case studies, categorical language levels, real file permissions and publication actions. |
| [PFG-150](https://app.notion.com/p/43431f7bdb56817eac2cc31deebfea57) Education & Learning | Four presets against eight source variants. Preserve program artwork, grouped academic terms, long titles and density. |
| [PFG-140](https://app.notion.com/p/43131f7bdb56819c9864d7c460708728) | Reconcile app widgets and remaining SEC-CC-00–14 families. Document real consumers and permissions. Keep native approval, React behavior, Code Connect and retirement evidence separate. |

## Execution checklist

- [x] **SB1.1** Confirm ownership, correct package test discovery, remove dependency cycles and expose the first tested `./sections` entry.
- [x] **SB1.2** Record the schema decision and pass strict Services compatibility, ID, depth, version and capability tests.
- [x] **SB1.3** Demonstrate the first Services layout, copy, undo and invalid-move round trip without Studio or Figma dependencies.
- [x] **SB1.4** Test first, middle and stale placement targets, cancel and single confirmation separately from nested content insertion.
- [x] **SB2.1** Register core body, action, collection, background, card, Cover and scoped theme fields with validated defaults and reset behavior.
- [x] **SB2.2** Pass nested operation, reference remapping, shared history and manual versus mocked proposal tests.
- [x] **SB2.3** Consolidate starter ownership and pass existing template, clone and transfer tests.
- [x] **SB2.4** Recreate Event options as an editable Services preset. Verify independent name, heading, grid settings, child edits, ordered actions and theme inheritance.
- [x] **SB2.5** Test proportional divider drags, nested splits, slot selection, add and delete operations, size limits and undo in the package.
- [x] **SB2.6** Exercise the examples in Storybook, including configurable per-block size checks during insertion, splitting and resizing. Verify that Gallery unlocks as the selected row grows.
- [x] **SB2.7** Drag a preset into a valid slot, move existing placements, swap compatible sections and undo the drop. Keep click and keyboard controls available.
- [x] **SB2.8** Exercise the outline, insert tray and library, split presets, cover ratio, scoped themes, phone layout and sample proposal in Storybook. [Local checks](../../docs/testing/manual-testing.md#pageforge-services-composition) cover both click and drop.
- [x] **SB2.9** Test direct text editing, local suggestions, cancellation, undo, per-card styles and inserting a sibling card in Storybook.
- [x] **SB2.10** Compare the two editors and test gallery replacement, crop positioning, photo descriptions, validation and undo in local Chromium.
- [x] **SB2.11** Test floating controls, minimized drawers, keyboard focus, direct selection, drag and drop and phone layouts in Simple Editor.
- [x] **SB2.12** Check that switching popup tools leaves the page, heading and gallery image in place. Verify resizing and dropping content behind an open panel.
- [x] **SB2.13** Check that the tool buttons stay in place when drawers slide in and out. Verify outside clicks, direct switching between preview items and nested dialogs.
- [x] **SB3.1** Integrate shared structure and legacy adapters across rendering entry points. [Replay the original 42-block import](../../packages/pageforge/src/editor/portfolio/RegisteredSections.test.tsx), six aliases and ten older views. Verify unknown-version recovery.
- [x] **SB3.2** Prove reader, SQL, asset, release and revision compatibility locally before enabling composed writes.
- [x] **SB3.3** Record Gate A evidence for Services, Gallery, FAQ and mixed content.
- [x] **SB4.1** Integrate the focused editor and its shared AI review flow with one Studio draft. Live provider verification is pending.
- [x] **SB4.2** Pass Gate B across two fixture pages, including compact selection, rename, conflict recovery and simulated AI creation and editing.
<!-- See the [Page Builder handoff](#after-pr-266--19-december-2026). -->
- [ ] **SB5.1** Reconcile each approved template category and recurring body in its owning ticket.
- [ ] **SB5.2** Verify remaining DevHub migration rows, workspace checks, manual guides and rollout readiness.
