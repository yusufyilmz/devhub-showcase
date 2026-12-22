---
name: design-review
description: Use for work inside Figma on MyStudio or PageForge - reviewing and fixing components, sections, templates and pages, token and effect audits, polish, library organization, duplicate merges, variable migration, creating or redesigning UI and planning design work. To build from Figma into the repository, compare code with a design or work with Code Connect, use design-implementation.
---

# Design review

Work in Figma. Name the product, audience, goal, target and exclusions, then check [repository rules](../../../AGENTS.md), the [design contract](../../../DESIGN.md#overview) and the [owning plan](../../../DESIGN.md#active-ui-plans). Approved masters govern appearance. The repository governs shipped behavior. Never edit repository source from this skill; hand that to [design-implementation](../design-implementation/SKILL.md).

## Choose a mode

| Request | Mode | What happens |
| --- | --- | --- |
| Review, audit, check, improve | Review | Inspect, then apply the fixes within the target |
| "Review only", "do not change" | Report | Findings only. No writes, scratch frames or comments |
| Move, rename, merge | Organize | Keep IDs, keys, bindings, overrides and links |
| Improve one named thing | Polish | Fix that and keep the composition |
| Create, redesign | Design | Compare two directions, build one example, then expand |
| Plan, inventory | Plan | Write only the plans or tasks that were asked for |

## What may change

A review request is permission to fix what it finds in the reviewed target. Do not ask again. Save a baseline first and report each change with before and after. A result with no change is valid.

Ask before these, and carry on with the other fixes while waiting:

- Deleting or retiring anything.
- Publishing a library or a Code Connect mapping.
- Changing a shared token, style or master that is used outside the reviewed target.
- Spending paid AI, Make or image credits.

Figma comments and tracker or Notion updates happen only when asked.

## Protect shared work

- **Small fix.** Record the original values and a matching render.
- **Shared or large change.** Trace nested components, tokens, overrides, prototype links and consumers. Keep a named version or an independent editable copy. A screenshot or a linked instance cannot restore a master.
- **Unknown impact.** Leave the shared original. Use a local override or a labeled proposal.
- Change original nodes. Never restore a whole shared file. Re-read the target just before writing, one writer per file.
- On pause or rejection stop writing, report what changed and keep both versions.

## Follow the task

| Task | Open |
| --- | --- |
| Any component, set or instance | [Component review](workflows/component-review.md) and the [property sheet](references/property-sheet.md) |
| Tokens, shadows, borders, effects | [Token and effect audit](workflows/token-effect-audit.md) |
| Generic or unfinished page | [Page art direction](workflows/page-art-direction.md) |
| New component or redesign | [Create a component](workflows/create-component.md), then the [finishing pass](workflows/finishing-pass.md) |
| Sections and section library | [Sections](workflows/sections.md) |
| Unused or duplicate variables | [Variable migration](workflows/variable-migration.md) |
| Plan a workstream | [Plan design work](workflows/plan-work.md) |
| Move or merge masters | [Library organization](references/library-organization.md) |

Read [Figma craft](references/figma-craft.md) before writing to the file and [visual quality](references/visual-quality.md) before any verdict. Load `figma:figma-use` before `use_figma`, `figma:figma-generate-design` for compositions and `figma:figma-generate-library` for reusable components. Find targets from the request or the [library index](../../../DESIGN.md#figma-library). Never invent node IDs.

## Resume a batch

Open the [owning plan](../../../DESIGN.md#active-ui-plans), check that accepted work and node IDs still match the live file and continue at the first open item. Skip accepted work that still matches. Continue independent families when one is blocked.

## Finish

Give each item **Keep** with a visible reason, **Improve** with what remains and how to recheck, or **Blocked** with the missing proof. After fixes, **Keep** is the result only when the recheck passes. Mark unavailable checks **Not verified**. Record batches with the [receipt](references/review-receipt.md).

When testing or changing this skill, use the [evaluation cases](references/evaluation.md).
