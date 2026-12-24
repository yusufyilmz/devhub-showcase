---
name: create-skill
description: "Create, review or improve skills in .agents/skills. Use when adding a skill, fixing one that is stale, too long or not triggering, merging overlapping skills or deciding whether guidance deserves a skill."
---

# Author a repository skill

A skill earns its place when the task recurs and an agent would get it wrong without help. Put one-off facts in docs, rules that always apply in [rules.yaml](../../rules.yaml) and isolated delegated work in a [subagent](../create-subagent/SKILL.md).

## Where the result belongs

```text
.agents/skills/<skill-name>/
  SKILL.md        # required: frontmatter and the instructions for the common case
  references/     # optional: contracts, maps and examples, read on demand
  workflows/      # optional: longer step-by-step procedures
  scripts/        # optional: deterministic helpers with tests
  assets/         # optional: templates and fixtures used in the output
```

Edit only `.agents/skills`. `.claude/skills` and `.codex/skills` are links to it, and `pnpm skills symlink` can add the optional `.cursor/skills` link. Never write a separate copy into a linked folder.

## Procedure

Give each skill one reusable capability.

1. Search `.agents/skills` for an owner. Extend it when its scope already covers the request, because two skills with similar triggers compete.
2. Follow the [workflow](workflows/create-and-evaluate.md) to define the trigger, write and test. [Scaffold](#scaffold) a new skill. Edit an existing one in place.
3. Fill every section of the scaffold to the [depth standard](references/authoring-standards.md#depth), after reading the source, its callers and its tests. A skill that only links elsewhere or repeats its description is unfinished. The same page covers frontmatter limits, file layout and writing.
4. Write the [description](references/authoring-standards.md#description) from the user's words, without the steps. Choose the [form of each instruction](references/authoring-standards.md#match-the-form-to-the-failure) from what goes wrong without it.
5. Check every path, command, export and link against the current source. Stale facts do more harm than missing ones because agents trust them.
6. [Test the behavior](references/testing-skills.md). Ask before starting agents. Work on one skill at a time.
7. Run `pnpm check:skills`, `pnpm check:docs` and `pnpm check:links`. After adding, renaming or removing a skill, update the routes in [rules.yaml](../../rules.yaml) and run `pnpm generate:agents-md`.

## Scaffold

```sh
pnpm skills scaffold <name> --description "Use when ..." --dry-run
pnpm skills scaffold <name> --description "Use when ..."
```

The first command only lists the files. The second writes `SKILL.md`, `references/overview.md` and `workflows/overview.md`. Each part to fill in is marked, and `pnpm check:skills` fails until you complete it or delete the file. Rename the two overview files after their content.

- Always pass `--description`. Without it the skill gets a generic one that triggers nothing.
- An invalid name or description stops the command. If the folder exists, the command changes nothing and exits 1. Read that skill and edit it instead.
- `scripts/` and `assets/` are not created. Add them only when needed.

To change what new skills start with, edit the [templates](../../../public-packages/devtools/agents/skills/templates) or [scaffold.ts](../../../public-packages/devtools/agents/skills/scaffold.ts), not a second scaffolder. The checks are in [validate.ts](../../../public-packages/devtools/agents/skills/validate.ts). Both ship in `@mystudio/devtools`, so add a changeset.

## Common mistakes

| Mistake | Do this |
| --- | --- |
| The skill repeats its description and links to docs | Write the facts and steps the agent needs at that point. |
| The description lists the steps | Name the situations that should trigger it. |
| Rules answer imagined problems | Start from a failed run, a correction or a review comment. |
| The skill only works for the test prompt | Fix the cause and test a different request. |
| "The text is clear, so testing is unnecessary" | It is clear to its author. Test it or report **reviewed only**. |
| A new skill overlaps an old one | Extend the owner. |

## Finish

Report the files created or changed, the checks and their results, which trigger cases you ran, which you only read through, and anything not verified. Do not change shared agent instructions or add tool permissions without saying so.

Only when asked to shorten or merge skills, use the [compact-context checklist](../compact-context/SKILL.md#mode-2-compact-a-project-skill) before editing.
