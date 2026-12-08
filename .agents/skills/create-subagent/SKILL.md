---
name: create-subagent
description: "Create or revise scoped Claude Code project agents, including
  read-only reviewers and authorized implementers."
---

# Create a scoped project agent

Inspect existing definitions in `.agents/agents`. Claude discovers them through `.claude/agents`. For another runtime, verify its own configuration format first.

Define a narrow mission, paths, acceptance criteria, tools and evidence to return. Follow the [agent format](references/claude-agent-format.md) and [creation workflow](workflows/create-and-review.md). Scaffold from the repo root:

```sh
node .agents/skills/create-subagent/scripts/scaffold-agent.mjs <name> \
  --description "<when to use>" --mission "<outcome>" --scope "<repo path>" --mode review
```

Review mode grants Read, Grep and Glob. Choose implementation mode only for explicitly authorized edits and shell execution. Preserve existing definitions. Tool access alone grants no permission to merge, deploy or approve work.

Inspect generated frontmatter and instructions. Run `pnpm check:skills` (includes scaffolder tests) and `pnpm check:docs`. Test a scoped task in the intended runtime when available. Report observed checks and unverified behavior. Plan task completion requires verified evidence from the worker.
