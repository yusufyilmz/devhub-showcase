# Design documentation

Start with the [MyDevStudio design system](../../DESIGN.md), [repository instructions](../../AGENTS.md) and [Design Director workflow](../../.agents/skills/mydevstudio-design-director/workflows/start.md). Use the current repository and approved native Figma designs as the source of truth. Older design proposals and review records are historical evidence, not independent execution queues.

## Active master plans

| Workstream | Plan | Responsibility |
| --- | --- | --- |
| Figma design review | [Final Figma review](../../.agents/plans/2026-12-07-figma-final-review-plan.md) | Review Sections, Pages, App Pages, Template Pages and Template App Pages against the shared UI library; approve and verify scoped improvements. |
| Shared UI implementation | [Figma library, React and Code Connect](../../.agents/plans/2026-12-07-figma-library-react-code-connect.md) | Reconcile shared components and section renderers with approved designs; verify tokens, exports, Storybook, interactions and Code Connect mappings. |

These are the two canonical design execution queues. Record progress, decisions, dependencies, blockers and verification evidence in the owning plan. Coordinate shared dependencies rather than maintaining duplicate checklists.

## Figma library

[Open MyDevStudio in Figma](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio).

| Area | Figma page | Review scope |
| --- | --- | --- |
| UI | [MyDevStudio UI](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=116-794) | Shared component, typography, token and interaction baseline, including Chat and companions. See the [library layout](figma-library-layout.md). |
| Sections | [MyDevStudio Sections](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=287-7464) | Reusable section families, layouts, responsive states and functional compositions. |
| Pages | [MyDevStudio Pages](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=103-314) | Platform and site pages, including creation, editing and publishing flows. |
| App Pages | [MyDevStudio App Pages](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=741-57941) | Application and Studio screens, navigation, settings and workflow states. |
| Templates | [MyDevStudio Template Pages](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=527-314) | Website starters, inner pages and template preview fidelity. |
| Template apps | [MyDevStudio Template App Pages](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=753-10874) | Composable functional pages and owner/public data boundaries. |

Confirm live page names, master IDs and approved variants before editing. The December 7 UI and Sections reorganization is the review baseline, not evidence that every renderer, theme or interaction has been verified. See the [library layout and audit limits](figma-library-layout.md).

## Review and implementation order

1. Confirm the shared UI baseline, source revision, existing component masters and semantic variables.
2. Review Sections first; resolve shared dependencies and classify extracted layouts as supported or proposed.
3. Review Pages, App Pages, Template Pages and Template App Pages in nonoverlapping agent workstreams.
4. Consolidate findings and approve scoped improvements. Preserve successful compositions, native master IDs, editable properties and linked instances.
5. Reconcile approved designs with React, run relevant Storybook and repository checks, and validate Code Connect mappings. Resolve the [Foundation mapping configuration gap](shadcn-code-connect.md#configuration-gap) before claiming full mapping coverage or publishing. Publish only with explicit authorization.

Use the [Design Director execution modes](../../.agents/skills/mydevstudio-design-director/workflows/execution-modes.md): start with read-only review, then polish approved defects or design approved missing compositions. Keep one owner per family or page, with independent quality review where needed. Report visual approval, native structure, renderer parity, runtime verification and Code Connect publication separately.

The template programme prioritizes complete template previews and starters, then Create, then verified editor and app gaps. Guided Create retains a title-only shortcut, two guided setup views before the private draft editor, and optional AI. Verify the current implementation of handle-free drafts, publishing, page visibility and template application before representing them as supported. Never expose private connected records through a public template or page preview.

## Supporting implementation plans

The following plans retain feature-specific requirements or unfinished engineering work. Consult them when relevant; do not restart their historical Figma review queues.

| Area | Reference |
| --- | --- |
| Create and onboarding | [Create flow](../../.agents/plans/2026-12-05-figma-create-onboarding.md) |
| Editor and publishing | [Editor experience](../../.agents/plans/2026-12-05-figma-editor-experience.md) |
| App states and permissions | [Remaining app-page work](../../.agents/plans/2026-12-05-figma-app-pages-remaining.md) |
| Foundations | [Effects and foundation follow-ups](../../.agents/plans/2026-12-05-figma-effects-foundations-followups.md) |
| Shadow implementation | [Shadow token reconciliation](../../.agents/plans/2026-12-05-shadow-tokens-code-reconciliation.md) |
| Cross-project shared UI | [Mezatonline shared UI gaps](../../.agents/plans/2026-12-06-mezatonline-shared-ui-gaps.md) |

Retain unfinished implementation plans until their remaining tasks and evidence have been transferred to the appropriate active plan. Keep historical ownership and candidate selections as evidence, not permanent model-specific assignments.

## Inventories and historical evidence

- [Figma ledgers](figma-ledgers.md): key map and `jq` recipes for the four large JSON ledgers below. Read this page, not the JSON files. Agents search them with `pnpm --silent lookup ledger "<query>"` and `jq`.
- [UI coverage audit inventory](../../.agents/plans/2026-12-06-figma-ui-coverage-audit.json) (3 MB): refresh the shared ledger in place; preserve its historical provenance.
- [UI family ledger](../../.agents/plans/2026-12-07-figma-ui-family-ledger.json): React families with source, stories, tests, Code Connect, exports and owner.
- [V12 screen inventory](../../.agents/plans/2026-12-05-figma-v12-screen-inventory.json) and [template/Create inventory](../../.agents/plans/2026-12-05-figma-templates-create-inventory.json): reference IDs and earlier screen coverage.
- [shadcn Foundation Code Connect](shadcn-code-connect.md): current mapping file locations, configuration gap, verification procedure and historical Foundation candidates.
- [Library layout snapshot](figma-library-layout.md): December 7 category map and scoped audit results, with the original December 5 reorganization retained as history.
- [Planning source evidence](../references/figma-next/2026-12-05-source-evidence.md) and [page-version review](../references/figma-next/2026-12-05-page-version-review.md): earlier observations and decisions.
- [Bundle validation](figma-bundle-validation.md): archive provenance and installer behavior. Do not rerun archived installers against the current layout.

Superseded plans remain available at their historical [December 7 repository baseline](https://github.com/yusufyilmz/devhub-showcase/tree/5cfa8f6532de65c9e20d56d117a791d250241da4/.agents/plans). Use that history for previous creative proposals, audit tables and completed-task evidence. Preserve any local-only work before deleting old files, and replace references to retired documents with canonical plan links or pinned historical links.

## Reference tools

The optional V12 HTML mockup lives at `docs/references/figma-v12/MyDevStudio-Mockups-V12.html` when supplied separately. Open it locally and append `?screen=site-calendar-draft` to jump to a screen. Use it for content and flow intent, not as the current component specification.

Historical prompts are not agent assignments. The earlier [section design](../../.agents/prompts/sonnet-sections.txt), [section review](../../.agents/prompts/opus-sections.txt), [V12 page design](../../.agents/prompts/sonnet-v12-pages.txt), [V12 page review](../../.agents/prompts/opus-v12-pages.txt) and [Effects and Foundations](../../.agents/prompts/effects-foundations.txt) prompts are historical reference briefs. Use the active master plans for new assignments.

## Verification

Follow the [repository verification gates](../../AGENTS.md#verification-gates) for each change. For documentation changes, run `pnpm check:links` and `pnpm check:docs`. For shared UI and visible behavior changes, follow the current Storybook workflow and applicable runtime checks. Record actual commands, results, design evidence and unverified checks in the owning plan. A native Figma component, static screenshot or local mapping does not prove runtime parity or publication.
