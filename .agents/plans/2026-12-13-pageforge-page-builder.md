# PageForge Page Builder implementation plan

**Status:** The study (P1.1–P1.4) is done. The unticked tasks are older than the code. Trimmed on 24 December 2026; the full history is in git. New editor work belongs in the [builder plan](2026-12-24-easy-builder-and-ai.md).

**Goal:** One place to create a private page, arrange real sections, check it on a phone, save it and publish the reviewed version.

## Before you build anything here

Much of P2 to P4 already exists. The boxes stay open because nobody compared each acceptance below with the code. Take one ticket per session, compare it, and tick it only with evidence.

| Tasks | What other records say | What is left |
| --- | --- | --- |
| P2.1, P2.2 | The [board plan](2026-12-16-mydevstudio-board-priorities.md) records local tests for readers, atomic saves, replay and conflicts (PFG-108–110) | Compare and tick |
| P2.3, P3.1 | The editor, preview and layout controls exist (PFG-111–113, 116) | Compare. Add no scope to the detailed editor |
| P3.2 | PFG-115 is built. PFG-114 continues as Step 3 of the builder plan | Compare PFG-115 |
| P3.3 | PFG-117 is built locally | The hosted journey, P0.2 in the builder plan |
| P4.1 | PFG-119 is built and waits for manual checks | Continues as Step 5 of the builder plan |
| P4.2 | Waits for customer need | Step 8 of the builder plan |
| P4.3 | PFG-122 and 123 are partly built | Compare, then the three examples in PFG-124 |

## Acceptance by ticket

| Tickets | Change and observable acceptance |
| --- | --- |
| [PFG-108](https://app.notion.com/p/43031f7bdb5681918c44e8d134e28871) | In shared types define stable site/page, group, slot, placement and section identities, explicit order, visibility, variant, bounded width, spacing and backgrounds. Keep names and paths mutable. Reject duplicates, dangling references and unsupported variants. Round-trip a hero, multi-section slot and footer. Exclude zoom, selection and panels. Align with SB3.1. |
| [PFG-109](https://app.notion.com/p/43031f7bdb5681eea3d5d70da0b7b524) | Ship deterministic readers first. Test legacy text, Flow, Split Scroll, Cover, Gallery, hidden items, empty Aside, old immutable releases and unknown versions across templates, draft RPC, transfer, preview and publication. Keep newer data recoverable and refuse incompatible writes. Check SQL starting at [pilot layouts](../../apps/devstudio/supabase/migrations/20261203090100_pageforge_pilot_layouts.sql) and section asset approval with SB3.2 before enabling writers. |
| [PFG-110](https://app.notion.com/p/43031f7bdb5681cd9b56d4707997bd67) | Extend existing page edits. Move preserves IDs, copy remaps internal references, collapse previews destinations, a batch or drag makes one history entry. Verify owner, target IDs and revision server-side. Reject stale, invalid and cross-owner batches atomically. Retry once by request ID. Compare conflicts before reapplying. |
| [PFG-111](https://app.notion.com/p/43031f7bdb5681c78257e042de45ac7c), [PFG-112](https://app.notion.com/p/43031f7bdb568185a3c8e2828d4860c2) | Use one renderer for editor, preview and visitor. Separate background extent, reading width, minimum height, parent gap and section padding. Test a single heading, long text, image/gradient backgrounds, transparent contrast and scoped reset. Check left/right sticky rails, three ratios, header offset, tall/empty fallback, DOM order, mobile stacking and release before Contact. |
| [PFG-113](https://app.notion.com/p/43031f7bdb5681ecbe01ee02b4033c7e), [PFG-116](https://app.notion.com/p/43031f7bdb5681988f91d1b34c23f17b) | Bind outline, canvas and contextual inspector to stable selection. Keyboard and pointer share operations, Escape cancels. Device, appearance and Fit/75%/100% are inspection only. Measure against the simulated viewport. Return from preview or section edits to the correct page, selection and draft. Use the Section Builder host when ready. |
| [PFG-114](https://app.notion.com/p/43031f7bdb568197b763c28d3803f24a), [PFG-115](https://app.notion.com/p/43031f7bdb5681849c5cd5f77eabebe0) | Reuse site lifecycle and templates. Blank title, split skeleton and selected page template open one private draft. Cancel preserves choices and capacity. Confirm rename, path, navigation and homepage impact. Insert only checked template sections in preview order at a named position. Show missing links, excluded assets and lossy replacement before a single undoable commit. |
| [PFG-117](https://app.notion.com/p/43031f7bdb5681308a85f58d442f9232) | After SB3 and the section handoff, run the signed-in two-page journey with Hero, Text/List, CTA and Services/Event options. Test switch, rename, delete/cancel, retry, save, reopen, owner preview, publish and visitor comparison. New drafts stay private. Confirm the previous release remains readable. |
| [PFG-118](https://app.notion.com/p/43031f7bdb56810498a1e0e891f3ddab), [PFG-119](https://app.notion.com/p/43031f7bdb5681889617d8b066030c94) | Use the shared typed proposal service. Bind site, page, selection, schema and revision at request time. Review a new brief and a scoped pin/tighten edit on desktop and phone. Dismiss writes nothing. Reject stale targets, unsupported fields and cross-scope suggestions. Apply once with one undo and no double charge. |
| [PFG-120](https://app.notion.com/p/43031f7bdb56816da5b4ec4c899884b8), [PFG-121](https://app.notion.com/p/43031f7bdb5681f2ab83f05dabdd6a3c) | Gate video/GIF conversion, posters and release allowlists by approved same-site references. Verify retries, withdrawal, pause, contrast, reduced motion and failure fallback. |
| [PFG-122](https://app.notion.com/p/43031f7bdb5681de9167cdc0e36b90f2), [PFG-123](https://app.notion.com/p/43031f7bdb568126a737e96d9841096f) | Reuse canonical Section Builder capabilities and one history. Verify blank block insertion and return. Save private group/section presets and duplicate pages with fresh identities. Reject ineligible references before commit. Preserve earlier copies. |
| [PFG-124](https://app.notion.com/p/43031f7bdb5681f4916adbbf4ecd501a) | Repeat on sticky About, a motion portfolio and a showroom with local product spacing. Include AI followed by a manual edit and a template mixed with a personal preset. Record remaining issues against their owners. |

## Rules to keep

- Keep the current reader and the last published release available during any rollout.
- If a compatibility check fails, turn off new writes. Never save a composed draft as a flat layout.
- A page group holds named columns, and a column holds several sections. A section's own rows and cards stay inside the section.
- Zoom, selection and open panels are never saved and never enter undo history.

Run `pnpm test packages/pageforge/src/document/pages packages/pageforge/src/editor/page-builder` for local checks and the [manual guide](../../docs/testing/manual-testing.md#pageforge-page-builder) for hand checks.

## Execution checklist

- [x] **P1.1** Trace the Notion view, Figma paths, current v1 ownership and Section Builder boundaries.
- [x] **P1.2** Test the temporary page model, placement identity, move, copy, collapse and shared undo.
- [x] **P1.3** Exercise the blank and populated page stories, insert, edit, return, selection and responsive preview in Chromium.
- [x] **P1.4** Record manual evidence, checks, limitations and the next design review.
- [ ] **P1.5** Review the interaction with the owner and record the Figma walkthrough separately.
- [ ] **P2.1** Validate the versioned model and compatible readers before writes (PFG-108/109).
- [ ] **P2.2** Validate atomic commands, storage, replay and conflict recovery (PFG-110).
- [ ] **P2.3** Share responsive composition and prove sticky bounds, spacing and themes (PFG-111/112).
- [ ] **P3.1** Connect Studio selection, section editing, keyboard controls and independent preview (PFG-113/116).
- [ ] **P3.2** Integrate page creation, lifecycle and selective insertion (PFG-114/115).
- [ ] **P3.3** Pass the first authenticated authoring and release journey (PFG-117).
- [ ] **P4.1** Prove scoped AI generation and review (PFG-118/119).
- [ ] **P4.2** Verify approved motion assets and controls (PFG-120/121).
- [ ] **P4.3** Prove custom blocks, presets, duplication and three published examples (PFG-122–124).

## Completion evidence

| Task | Verified evidence |
| --- | --- |
| P1.1 | Read 49 live board entries, inspected the Blank page and Page editor references and verified the v1 placement, edit and save contracts at ba2f4dac. |
| P1.2 | The new pageModel test first failed at the missing model import. All 3 model cases then passed, covering blank assembly, stale moves, hidden items, ID remapping and shared history. |
| P1.3 | All 23 PageForge Chromium story tests passed with no accessibility violations. A blank-page regression test caught Contact landing in the split. Contact now gets its own third group. Confirmed pointer resize and cancellation, real Gallery drop and undo, separate page histories and phone order. |
| P1.4 | Local guide and review questions recorded. The three model tests, Storybook production build, catalog check and affected checks passed. Desktop and compact checks included 320, 390, 768 and 1440px. Hosted and owner review remain open. |
