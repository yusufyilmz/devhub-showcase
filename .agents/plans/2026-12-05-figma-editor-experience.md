# MyDevStudio editor, settings and publishing continuation

> **Current ownership (2026-12-06, user handoff).** Claude Sonnet owns design creation, refinement, technical review and engineering handoff, superseding earlier assignments. Approvals and deferred foundations are unchanged. See the [lead handoff](2026-12-05-figma-lead-handoff.md).

**Status:** Proposed v6 ownership and design acceptance plan; no new designs or implementation verified. **Owner:** GPT Work final UX/design; Opus technical QA; Sonnet optional targeted exploration. Editor arrival belongs to priority 2 (Create); broader P4 completion belongs to priority 3 alongside app gaps. Use the [current Figma review](2026-12-07-figma-final-review-plan.md), [Create plan](2026-12-05-figma-create-onboarding.md), [V12 master](https://github.com/yusufyilmz/devhub-showcase/blob/5cfa8f6532de65c9e20d56d117a791d250241da4/.agents/plans/2026-12-05-figma-v12-pages-master-plan.md), and existing [page briefs](https://github.com/yusufyilmz/devhub-showcase/blob/5cfa8f6532de65c9e20d56d117a791d250241da4/.agents/plans/2026-12-05-figma-v12-pages-sonnet-design.md) and [technical review](https://github.com/yusufyilmz/devhub-showcase/blob/5cfa8f6532de65c9e20d56d117a791d250241da4/.agents/plans/2026-12-05-figma-v12-pages-gpt-review.md). This is a connected-journey acceptance supplement, not a request for new versions of every screen.

## Start from actual work

Check current root/scoped AGENTS.md, repository skills, live implementation, the current Figma Pages canvas, and local progress. Compare existing GPT, Sonnet and Opus designs when present. The inspected page inventory showed Sonnet concept B desktop/mobile editor, preview, visibility and release frames. The remaining P4 originals already exist; do not infer missing designs from an old unchecked box. Verify current source before making a promise about behavior. Keep the existing Studio Chat, global headers/footers, shared masters and theme system. A user-approved composition stays locked unless the user approves an alternative. Keep all existing frame IDs. No Figma mutation during planning.

## Scope and original identities

The original inventory is the source for route and screen intent; P4 has 14 entries, including `template-library` which belongs to priority 1. Preserve all IDs. The other 13 follow:

| Screen ID | Title | Original inventory intent |
| --- | --- | --- |
| `editor` | PageForge editor | The approved editor with live preview and save status at the bottom. |
| `preview` | Private page preview | Owner preview with device widths and private status. |
| `visibility` | Page visibility | Current public visibility and a pending privacy change. |
| `release` | Review and publish | Review the affected pages before an explicit release. |
| `settings` | Site settings | Identity, homepage, language, and navigation settings. |
| `translations` | Page translations | English and Turkish editing and release status. |
| `domains` | Domains and aliases | Canonical address, verified domains, and compatible aliases. |
| `collections` | Manage collections | Manage entries, visibility, and the published path. |
| `import` | Import to PageForge | Review sections and the destination before applying an import. |
| `pageforge-ai` | PageForge Assistant | Review a generated proposal for the page before applying it. |
| `portfolio-editor` | Portfolio editor | Section visibility, display variants and live preview with an editable portfolio draft. |
| `cv-editor` | CV editor | Document versions, source language, and public visibility. |
| `homepage-choice` | Personal homepage choice | An explicit switch between the current portfolio and a published PageForge homepage. |

## Final design contract

- **Arrive from Create:** open the saved private draft and show its selected template/pages and appearance. Recover a saved draft if editor navigation fails; never duplicate creation. Confirm current backend support before calling this implemented.
- **Work in context:** identify the selected site and page, show private/draft/live scope and revision/save state truthfully. Provide the main editing action, preview and publication as distinct actions. Keep a coherent canvas/section inspector and responsive panels; place save status at the bottom of its relevant panel/card where the existing layout calls for it. Avoid a new mandatory wizard. Do not invent a separate editor for each page type when existing components support it.
- **Structure and content:** use actual existing page/section schemas, editors, variants, visibility controls, layouts and shared forms; support keyboard-accessible move/reorder and touch alternatives wherever behavior exists. Preserve content when switching layout unless an explicitly reviewed change requires otherwise. Check empty, missing, invalid and long content, read-only/permission states, unsaved edits, save failure, retry and stale revisions. Document proposed capabilities separately from shipped behavior.
- **Preview and publish:** distinguish owner draft, visitor preview and public snapshot. A draft edit is not a public change. Show what will be published, resolve first public address only after code supports handle-free drafts, reuse claimed addresses, and keep private sources hidden. Preserve canceled/failed release state and avoid implying publication occurred without confirmation.
- **Portfolio/CV and settings:** keep real shared profile data and current download behavior. Use existing Section visibility/layout controls and preserve locale-specific copy; translating navigation must not silently translate authored content. Domains, collections, import, and homepage choice use current permissions and validation. AI proposals are reviewable, cancellable and optional; no silent publishing, overwriting or external connection.
- **Mobile and accessibility:** prioritize content and primary actions rather than shrinking the desktop shell. Check 1440/768/375 and 320 where needed; light/dark and representative alternate theme; long Turkish copy, touch and keyboard focus, scroll containment, focus restoration, reduced motion and error recovery. Use linked instances and tokens; report shared gaps to their owners. No foundations/effects migration here.

## Acceptance and evidence

GPT owns the selected final design and prototype; Opus checks structural/source/interaction-state integrity and returns material UX decisions. Reuse the original P4 checklist evidence instead of marking duplicate page completions. A prototype demonstrates only the designed path, never persistence, authorization, publish isolation or real React behavior. For later implementation, inspect actual source paths and run the applicable root/scoped repository gates. No commit, push, PR, deployment or publishing without explicit authorization.

## Current Figma evidence

Preserve the desktop editor at [Lead desktop arrival](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=555-17571). The preferred mobile refinement uses [Preview](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=564-18334), [Sections](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=564-18497), and [Edit](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=564-18660) panels, adapted from [the earlier 375 frame](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=555-17975). The panels share the page, selected Hero, Private draft indicator and Publish action. The 108 × 46 navigation controls remain linked to the StudioButton masters. Inspected all three screenshots and read back the destinations for their design hyperlinks. The original stacked mobile frame remains a reference.

The default preview and editor exclude Private dining when it is off. Publish leads to the existing address-choice frame. Still verify true panel switching and focus restoration with unsaved edits, mobile keyboard, private/published snapshots, page visibility versus navigation inclusion, release failures, and the corresponding portfolio editor adaptation.

The mobile Edit panel uses the linked filled Textarea variant `199:2248` for the two-line headline. The [publishing cancellation state](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=555-19936) now distinguishes the previous live release from private draft edits. Verified phone and desktop Figma controls and design links. The repository has no changes to publication code.

### Completion batch, 2026-12-06

- Phone portfolio editor panels Preview `583:23110`, Sections `583:23394`, Edit `583:23672`, matching the page editor pattern.
- Keyboard-open edit state `583:23950` (keyboard is an illustration).
- Publish review `583:24141` / `583:24225`: exact public pages, Public separate from In menu, claimed address reused, exclusions listed.
- Not verified: panel switching with unsaved edits, focus restoration, real mobile keyboard, release behaviour.

## Execution checklist

- [x] **E1.1** Reconcile existing P4 designs, live source, user-approved boards and checklist status. Record Keep/Polish/Design needed decisions and exact selected nodes. — evidence: 64-screen disposition in `2026-12-05-figma-v12-pages-gpt-review.md` (2026-12-06).
- [ ] **E1.2** Verify Create-to-editor arrival, save/retry/resume and correct selected site/page context; record contract gaps.
- [ ] **E2.1** Complete verified editing, section/layout/visibility and responsive panel gaps; preserve existing masters.
- [ ] **E2.2** Complete preview, release, first address and private/public snapshot states using the current source model.
- [ ] **E2.3** Reconcile portfolio/CV, settings, translations, domains, collections, import, assistant and homepage choice against existing P4 briefs; close only verified gaps.
- [ ] **E3.1** Capture matched desktop/mobile/necessary tablet screenshots, theme/locale specimens, prototype journeys and exact source mappings.
- [x] **E3.2** Opus independently accepts technical integrity or returns actionable issues to GPT; record user decisions, code blockers and runtime status separately. — evidence: 64-screen disposition in `2026-12-05-figma-v12-pages-gpt-review.md` (2026-12-06).
- [ ] **E3.3** Update original V12 checklist evidence without resetting prior work or claiming unexecuted tests.
