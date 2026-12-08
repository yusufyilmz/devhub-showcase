---
name: create-plan
description: "Write, resume or verify implementation plans with stable task IDs
  under .agents/plans."
---

# Plan and track implementation

Read the existing plan, applicable instructions and affected source. Follow the [planning and execution workflow](workflows/plan-and-execute.md). For a new plan, use the [template](references/plan-template.md) at `.agents/plans/YYYY-MM-DD-short-slug.md`.

Define the goal, scope, risks, ownership boundaries and observable acceptance criteria. Order tasks by dependency with verified paths, commands and expected results. Include red/green/refactor for code and separate validation, documentation, review and rollout tasks where applicable.

End with a single `## Execution checklist` using stable unique IDs: `- [ ] **P1.1** Description`. Preserve existing IDs, states and evidence on resume. Add IDs in place for legacy tasks.

After verifying the acceptance criteria, record the observed result:

```sh
node .agents/skills/create-plan/scripts/mark-task.mjs <plan-path> --id P1.1 --evidence "<observed result>"
```

The helper records supplied evidence. If unavailable, update the same checklist manually. Keep unverified tasks open and include verified plan updates with the implementation when committing is authorized.
