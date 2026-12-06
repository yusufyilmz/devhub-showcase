# Design documentation

Start with the [MyDevStudio design system](../../DESIGN.md) and the [Design Director start workflow](../../.agents/skills/mydevstudio-design-director/workflows/start.md). Use the execution checklists in the linked plans and record evidence in the owning plan.

## Current work

The [December 6 lead handoff](../../.agents/plans/2026-12-05-figma-lead-handoff.md) assigns Claude Sonnet design and technical review for the page program. Use that handoff for ownership and selected candidates. The earlier GPT Work, Sonnet, and Opus prompts are references from previous assignments.

| Workstream | Where to start |
| --- | --- |
| Templates, Create, editor and app pages | [Program](../../.agents/plans/2026-12-05-figma-templates-create-program.md), [Templates](../../.agents/plans/2026-12-05-figma-template-experience.md), [Create](../../.agents/plans/2026-12-05-figma-create-onboarding.md), [Editor](../../.agents/plans/2026-12-05-figma-editor-experience.md), [App states](../../.agents/plans/2026-12-05-figma-app-pages-remaining.md) |
| V12 screen references | [Master plan](../../.agents/plans/2026-12-05-figma-v12-pages-master-plan.md), [creative briefs](../../.agents/plans/2026-12-05-figma-v12-pages-sonnet-design.md), [technical review](../../.agents/plans/2026-12-05-figma-v12-pages-gpt-review.md), [original 64-screen inventory](../../.agents/plans/2026-12-05-figma-v12-screen-inventory.json), [supplemental inventory](../../.agents/plans/2026-12-05-figma-templates-create-inventory.json) |
| Sections and shared UI | [Reconciliation and integration](../../.agents/plans/2026-12-05-figma-library-reconciliation.md), [creative plan](../../.agents/plans/2026-12-05-figma-sonnet-creative-plan.md), [technical review plan](../../.agents/plans/2026-12-05-figma-opus-review-plan.md), [December 6 UI coverage audit](../../.agents/plans/2026-12-06-figma-ui-coverage-audit.md) |
| Deferred foundations | [Effects and Foundations](../../.agents/plans/2026-12-05-figma-effects-foundations-followups.md), [token audit](../../.agents/plans/2026-12-05-figma-token-audit.md), [shadow reconciliation](../../.agents/plans/2026-12-05-shadow-tokens-code-reconciliation.md) |

The page program prioritizes complete template previews and starters, then Create, then verified editor and app gaps. Guided Create has two setup views before the private draft editor, with a title-only shortcut and optional AI. The plans track the backend dependencies for handle-free drafts and publishing. Consult the page inventory before revisiting existing app boards. [Program decisions](../../.agents/plans/2026-12-05-figma-templates-create-program.md#decisions-for-this-program).

Use the [coverage audit](../../.agents/plans/2026-12-06-figma-ui-coverage-audit.md) and [lead handoff](../../.agents/plans/2026-12-05-figma-lead-handoff.md) before touching a shared master or template mapping. Keep one owner per family and coordinate with the audit and Hero owners. Record design review, user approval, renderer parity, Code Connect publication, and runtime verification independently.

## Figma files and evidence

- [MyDevStudio Figma file](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio), with [UI](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=116-794), [Sections](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=287-7464), [Pages](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=103-314), and the [Templates page observed in the December 6 audit](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=527-314).
- [shadcn Foundation Code Connect](shadcn-code-connect.md) for the approved React templates and the remaining Foundation inventory.
- [December 5 library layout snapshot](figma-library-layout.md) for the reported in-place reorganization and original master locations.
- [December 5 planning sources](../references/figma-next/2026-12-05-source-evidence.md) and [page-version review](../references/figma-next/2026-12-05-page-version-review.md) for earlier observations and design decisions.
- [December 5 planning bundle validation](figma-bundle-validation.md) for archive provenance and installer behavior. Work from the plans already in this checkout. Archived installers target their original bundle layouts.

## Reference tools

The optional V12 HTML mockup lives at `docs/references/figma-v12/MyDevStudio-Mockups-V12.html` when supplied separately. Open it locally and append `?screen=site-calendar-draft` to jump to a screen. Pull editable assets from the existing Figma libraries.

The older [section design](../../.agents/prompts/sonnet-sections.txt), [section review](../../.agents/prompts/opus-sections.txt), [V12 page design](../../.agents/prompts/sonnet-v12-pages.txt), and [V12 page review](../../.agents/prompts/opus-v12-pages.txt) prompts retain reference briefs. Use the current handoff for assignments. The [Effects and Foundations brief](../../.agents/prompts/effects-foundations.txt) remains deferred.

Follow the repository [verification gates](../../AGENTS.md#verification-gates) for the change at hand. For code changes, consult the relevant renderer and Storybook stories and verify the affected behavior.
