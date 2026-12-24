# Standards for repository skills

## Frontmatter

`SKILL.md` starts at byte one with YAML frontmatter:

```yaml
---
name: example-skill
description: Create example outputs for a recurring repo task. Use when asked to perform this task, improve its output or check its result.
---
```

| Field | Rule |
| --- | --- |
| `name` | Matches the folder. 1–64 lowercase letters or digits with single hyphens. Quote names YAML reads as numbers or booleans. |
| `description` | Nonblank string up to 1,024 characters. |
| `compatibility` | Optional, 1–500 characters. |
| `license`, `allowed-tools` | Optional strings. Quote numeric metadata values. |
| `disable-model-invocation` | Optional. When `true`, Claude Code runs the skill only when the user types its name. Keep the existing value unless asked. |

Preserve fields that belong to another host, including `agents/openai.yaml`.

The description is all an agent sees when choosing a skill. Say what the skill does and name the requests, files or symptoms that should trigger it. If a neighboring skill is easily confused with it, say what to skip.

## Files

- `SKILL.md` covers the common case: goal, steps, how to verify and when to stop. Keep it within 500 lines and aim for fewer than 5,000 body tokens.
- `references/` holds facts needed for some tasks. `workflows/` holds longer procedures. Say in `SKILL.md` when to open each one. A short skill needs neither.
- For workflows that modify files or external data, specify the required authorization, when to stop and how to recover the affected work without overwriting other edits.
- `scripts/` holds deterministic work that agents would otherwise rewrite. Document inputs and failures, and colocate a test. Check `pnpm skills` for an existing command first.
- `assets/` holds templates and fixtures used in the output. Keep secrets, customer content and compiled binaries out.

## Writing

- Explain why a rule exists. A reader who knows the reason can handle cases the rule did not foresee.
- State each rule once and link to it elsewhere. Link to `AGENTS.md`, `docs/conventions.md` and the [workspace map](../../repo-architecture/references/workspace.md) instead of copying package rules that will drift.
- Leave out general knowledge the agent already has. Keep repository facts, traps and commands.
- Avoid dated status, ticket progress and local preview IDs. They go stale quickly.
- Write original text. Check the license before including outside material, and avoid runtime dependencies on upstream repositories or network access.
- Mark quoted examples clearly and remove scaffold placeholders. The [project settings](../../../../repo-cli.json) list retired names and editor requirements.

## What the checks prove

`pnpm check:skills` validates frontmatter, links, size, placeholders and Markdown formatting. Run `pnpm test:agent-authoring` for the helper tests. It also warns above 800 lines or 8,000 bytes. It cannot show that a skill triggers, works in every runtime or gives correct advice.
