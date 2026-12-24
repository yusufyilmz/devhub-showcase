---
name: create-plan
description: "Write, resume or check off implementation plans in .agents/plans. Use when asked to plan a feature or refactor, continue an existing plan, record progress or check whether a plan is done."
---

# Plan and track implementation

Plans outlive a session, and another agent often executes them. The file alone must show what is done, why, and everything the planner learned about the code, so the executor does not repeat the research.

- **New plan.** Read the affected source first, then fill the [template](references/plan-template.md) at `.agents/plans/YYYY-MM-DD-short-slug.md`. The [workflow](workflows/plan-and-execute.md#write) covers ordering and scope. Record [codebase findings](workflows/plan-and-execute.md#record-findings) as you read, not from memory at the end.
- **Existing plan.** Run the plan's [freshness check](workflows/plan-and-execute.md#execute), trust the findings for unchanged files and re-read only what changed. For a plan without checksums, check its claims against the current code. A ticked box from an older session is a claim, not proof. Follow [execution](workflows/plan-and-execute.md#execute) and keep existing IDs, states and evidence.
- **"Is this plan done?"** Compare each acceptance criterion with the code and tests, then report done, open and superseded items. Change the file only when asked.

Keep one `## Execution checklist` with stable, unique IDs: `- [ ] **P1.1** Description`. Only the `## Completion evidence` table follows it.

Tick a task after you have seen its acceptance criterion pass:

```sh
node .agents/skills/create-plan/scripts/mark-task.mjs <plan-path> --id P1.1 --evidence "<observed result>"
```

The helper ticks the box and stores the evidence you give it. It runs no checks. Evidence is one line of up to 500 characters without `|`. If the helper cannot run, edit the same checklist and table by hand.
