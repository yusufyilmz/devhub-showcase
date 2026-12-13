# Design documentation

Find the requested family in the [live Figma index](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1840-903) or use a [bounded lookup](figma-ledgers.md#look-up-a-record). Read only matching rows and the relevant plan section.

Start with the [MyDevStudio design system](../../DESIGN.md), [repository instructions](../../AGENTS.md) and [Design Director workflow](../../.agents/skills/mydevstudio-design-director/workflows/start.md). Use the current repository and approved native Figma designs as the source of truth. Older design proposals and review records are historical evidence, not independent execution queues.

## Current UI work

Start with the [master UI audit and six active plans](ui-token-effect-audit.md#active-ui-plans). Check the Design Library for reusable parts before editing. [Notion](https://app.notion.com/p/43131f7bdb5681de8a07e2d7fa3dfa8f) owns task status and dependencies.

| Need | Use |
| --- | --- |
| Family, current task or blocker | [Migration register](ui-migration-register.csv) · Filter by `record=family` for current evidence or `record=v1 baseline` for the legacy snapshot. |
| Match the December 13 UI changes in Figma | [Session checklist and Storybook examples](2026-12-13-figma-handoff.md) |
| Verify a design handoff | [Figma UI handoff](figma-ui-ready.md) · [Inventory lookup](figma-ledgers.md) |
| Theme rules and token usage | [Theme and token foundations](../../DESIGN.md#03-theme-and-token-foundations) · [Effects and motion](../../DESIGN.md#effects-and-motion-variables) |
| Foundation migration and Figma gaps | [Foundation register](ui-foundations.md) · [Live Figma lookup](../../packages/ui/tools/design-library.md#look-up-one-variable-or-frame) |
| Browser evidence and associations | [Storybook and Code Connect QA](ui-storybook-qa.md) · [Replay the pilot](../../packages/ui/tools/design-library.md#replay-the-pilot-in-chromium) |

## Figma library

[Open MyDevStudio in Figma](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio).

| Area | Figma page | Review scope |
| --- | --- | --- |
| UI | [MyDevStudio UI](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=1174-1041) | Shared components, typography, tokens and interactions. Chat, Socials and Planning have their own pages. |
| Sections | [MyDevStudio Sections](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=2135-843) | Reusable section families, layouts, responsive states and functional compositions. |
| Pages | [MyDevStudio Pages](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=103-314) | Platform and site pages, including creation, editing and publishing flows. |
| App Pages | [MyDevStudio App Pages](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=741-57941) | Application and Studio screens, navigation, settings and workflow states. |
| Templates | [MyDevStudio Template Pages](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=527-314) | Website starters, inner pages and template preview fidelity. |
| Template apps | [MyDevStudio Template App Pages](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=753-10874) | Composable functional pages and owner/public data boundaries. |

Confirm live page names, master IDs and approved variants before editing.

## Review and handoff

Use the [Design Director modes](../../.agents/skills/mydevstudio-design-director/workflows/execution-modes.md) and review only the relevant scope. Preserve successful compositions, native IDs, authored content, editable properties and linked instances. Record visual approval, native structure, runtime checks and remote associations independently. Publication requires explicit authorization.

Continue the [page review queue](../../.agents/plans/mydevstudio-page-creation-and-editing-plan.md#page-review-order) after Sections.

## Verification

Follow the [repository verification gates](../../AGENTS.md#verification-gates) for each change. For documentation changes, run `pnpm check:links` and `pnpm check:docs`. For shared UI and visible behavior changes, follow the current Storybook workflow and applicable runtime checks. Record actual commands, results, design evidence and unverified checks in the owning plan. A native Figma component, static screenshot or local mapping does not prove runtime parity or publication.
