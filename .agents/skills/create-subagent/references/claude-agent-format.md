# Claude Code agent format

Store each agent in `.agents/agents/<kebab-case-name>.md`. `.claude/agents` is a link to that folder, so do not create a second copy. This format is for Claude Code. Check another runtime's own schema before writing an agent for it.

```md
---
name: access-reviewer
description: Review MyDevStudio server changes for authorization regressions. Use when a diff touches identity, permissions or ownership.
tools: Read, Grep, Glob
model: inherit
---

# Access reviewer

Find authorization and owner isolation risks in the requested diff.

Read AGENTS.md, the relevant skill and only the source needed for this mission. Do not change files.

Return:

- Findings with severity, file and line, how to reproduce and a suggested test.
- Paths inspected and checks not run.
- Open questions.
```

See [security-reviewer](../../../agents/security-reviewer.md) for a complete example.

## Tools

| Agent | Tools | Behavior |
| --- | --- | --- |
| Reviewer or researcher | `Read, Grep, Glob` | Inspects and reports |
| Implementer | `Read, Grep, Glob, Edit, Write, Bash` | Makes authorized, scoped changes and runs checks |

Keep `Bash`, `Edit` and `Write` away from inspection agents, since `Bash` can also write files. The list controls which tools an agent can call. It is not a sandbox and does not stop an agent from reading a file, so protect credentials separately.

Use `model: inherit` unless measured cost or quality justifies another model.

## Mission

The agent starts without this conversation, so its file must stand alone. Include:

1. One outcome that can be checked. "Review this diff for owner isolation" works. "Improve the repository" does not.
2. Paths in scope and areas to leave alone.
3. The instructions and skills to read first.
4. Checks to run and what to do when a tool is missing.
5. The report fields the caller needs.
