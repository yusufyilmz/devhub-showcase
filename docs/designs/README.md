# Design documentation

[UI component catalog](figma-ui-catalog.md) · Start here to find a reusable Figma master by role or folder.

Start with the [MyDevStudio design system](../../DESIGN.md), [repository instructions](../../AGENTS.md) and [Design Director workflow](../../.agents/skills/mydevstudio-design-director/workflows/start.md). Use the current repository and approved native Figma designs as the source of truth. Older design proposals and review records are historical evidence, not independent execution queues.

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

1. Start shared UI work in the [UI Review Master Plan](../../.agents/plans/2026-12-08-ui-review-master-plan.md) and open the relevant folder plan. Confirm the source revision, existing component masters and semantic variables. Find verified handoffs in the [Figma UI Ready log](figma-ui-ready.md).
2. Continue through the Section Library folder plans once the shared UI dependencies have a disposition. Apply the [Section Library review criteria](../../.agents/plans/2026-12-08-figma-design-review-plan.md#p1b4--review-the-section-library) and classify extracted layouts as supported or proposed.
3. Consolidate findings and approve scoped improvements. Preserve successful compositions, native master IDs, editable properties and linked instances.
4. Follow the [UI Implementation and Code Connect Plan](../../.agents/plans/2026-12-08-ui-implementation-and-code-connect-plan.md) to reconcile approved designs with React, run relevant Storybook and repository checks, and validate mappings. Check the [Foundation mapping configuration](shadcn-code-connect.md#configuration) and validate the selected mappings before publishing. Publish only with explicit authorization.

Pages, App Pages, Template Pages and Template App Pages remain queued in the [wider design review plan](../../.agents/plans/2026-12-08-figma-design-review-plan.md#review-order).

Use the [Design Director execution modes](../../.agents/skills/mydevstudio-design-director/workflows/execution-modes.md): start with read-only review, then polish approved defects or design approved missing compositions. Keep one owner per family or page, with independent quality review where needed. Report visual approval, native structure, renderer parity, runtime verification and Code Connect publication separately.

The template programme prioritizes complete template previews and starters, then Create, then verified editor and app gaps. Guided Create retains a title-only shortcut, two guided setup views before the private draft editor, and optional AI. Verify the current implementation of handle-free drafts, publishing, page visibility and template application before representing them as supported. Never expose private connected records through a public template or page preview.

Retain unfinished implementation plans until their remaining tasks and evidence have been transferred to the appropriate active plan. Keep historical ownership and candidate selections as evidence, not permanent model-specific assignments.

## Inventories and historical evidence

- [Figma inventories](figma-ledgers.md) lists the three reference files and shows how to retrieve individual records or counts.
- [shadcn Foundation Code Connect](shadcn-code-connect.md) describes the current mapping locations, configuration, and verification procedure.
- [UI v2 Storybook and Code Connect QA](ui-v2-storybook-qa.md) defines category acceptance checks, visual baselines and the mapping cutover workflow.
- [Library layout snapshot](figma-library-layout.md): December 7 category map and scoped audit results, with the original December 5 reorganization retained as history.
- [Bundle validation](figma-bundle-validation.md): archive provenance and installer behavior. Do not rerun archived installers against the current layout.

Superseded plans remain available at their historical [December 7 repository baseline](https://github.com/yusufyilmz/devhub-showcase/tree/5cfa8f6532de65c9e20d56d117a791d250241da4/.agents/plans). Use that history for previous creative proposals, audit tables and completed-task evidence. Preserve any local-only work before deleting old files, and replace references to retired documents with canonical plan links or pinned historical links.

## Verification

Follow the [repository verification gates](../../AGENTS.md#verification-gates) for each change. For documentation changes, run `pnpm check:links` and `pnpm check:docs`. For shared UI and visible behavior changes, follow the current Storybook workflow and applicable runtime checks. Record actual commands, results, design evidence and unverified checks in the owning plan. A native Figma component, static screenshot or local mapping does not prove runtime parity or publication.
