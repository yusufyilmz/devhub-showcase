---
name: design-director
description: Use for MyDevStudio or PageForge design inventories, category tasks,
  creating or updating editable pages, Figma reviews and full user journeys.
  Covers templates, sections, components, variants, reuse, visual critique,
  polish, accessibility, motion, library organization, duplicate audits,
  variable migration, tokens, effects, Code Connect, design handoff and
  comparing or syncing published Figma releases into React.
  Skip unrelated backend, test and code maintenance.
---

# Design Director

Name the product, audience, goal, target and exclusions. Check [repository rules](../../../AGENTS.md), the relevant [design contract](../../../DESIGN.md#overview), [owning plan](../../../DESIGN.md#active-ui-plans) and linked Notion task. Approved masters govern appearance. Check available APIs in the host and verify runtime claims through observed behavior. Limit approved exceptions to their scope. Report conflicts and continue independent work. On [resumption](references/design-direction.md#plan-by-user-task), follow the first open task’s authorized mode.

## Choose a mode

| Intent | Deliverable |
| --- | --- |
| Plan | [Inventory by journey](references/design-direction.md#plan-by-user-task). Write only requested plans or tasks. |
| Review | Read-only findings. Leave files, Figma, comments and tickets untouched. |
| Organize | [Move or consolidate originals](references/figma-review.md#organize-or-consolidate) without changing appearance, identity or behavior. |
| Polish | Review first, preserve what works and fix demonstrated issues at their owner. A justified no-change result is valid. |
| Design | Compare two directions, choose one and verify one editable example before expanding. Isolate redesign proposals. |

“Review and fix” permits scoped fixes. Keep Figma, implementation and tracker authority separate. Ask only when an unresolved choice materially changes the result. Before edits [protect shared work](references/figma-review.md#protect-shared-work). Stop writes immediately on pause or rejection.

## Follow the requested task

- For native inspection or editing use the [Figma workflow](workflows/figma.md). For components, sets and instances use [family review](references/figma-review.md). Check [duplicate candidates](references/figma-review.md#organize-or-consolidate) before proposing a merge.
- For pages, sections, templates or complex flows use [art direction](workflows/art-direction.md) and [product direction](../repo-product-direction/SKILL.md). For a focused critique or finishing pass use [visual quality](references/visual-quality.md). For all ten techniques see the [optional checks](workflows/art-direction.md#optional-techniques).
- For unused variables, duplicate roles, rebinding or retirement use [variable migration](workflows/variable-migration.md).
- For a publish comparison or release sync, [pin both versions](workflows/figma.md#published-releases) first. For Figma versus React, token-only sync or implementation handoff use [design and code review](workflows/design-code-review.md). For mapping evidence use [Code Connect checks](references/parity.md#handoff).
- When testing or changing this skill, use the [evaluation scenarios](references/evaluation.md).

## Report the decision

For each reviewed item give **Keep** with a visible reason, **Improve** with impact, smallest fix and recheck, or **Blocked** with a critical defect or missing proof. Rank by user impact. Link evidence and separate changes from findings. Mark unavailable checks **Not verified**. For audits use the [family report](references/figma-review.md#report-one-result-per-family). Native integrity, visual approval, runtime parity and Code Connect each need their own evidence.
