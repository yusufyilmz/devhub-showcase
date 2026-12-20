---
name: create-skill
description: "Create, review or improve skills in .agents/skills. Use when adding a
  skill, fixing one that is stale, too long or not triggering, merging
  overlapping skills or deciding whether guidance deserves a skill."
---

# Author a repository skill

A skill earns its place when the task recurs and an agent would get it wrong without help. Put one-off facts in docs, rules that always apply in [rules.yaml](../../rules.yaml) and isolated delegated work in a [subagent](../create-subagent/SKILL.md).

1. Search `.agents/skills` for an owner. Extend it when its scope already covers the request, because two skills with similar triggers compete.
2. Follow the [workflow](workflows/create-and-evaluate.md) to define the trigger, write and test. Scaffold new skills with `pnpm skills scaffold <name> --description "<trigger>"`. Edit existing ones in place.
3. Use the [standards](references/authoring-standards.md) for frontmatter limits, file layout and writing.
4. Check every path, command, export and link against the current source. Stale facts do more harm than missing ones because agents trust them.
5. Run `pnpm check:skills`, `pnpm check:docs` and `pnpm check:links`. After adding, renaming or removing a skill, update the routes in [rules.yaml](../../rules.yaml) and run `pnpm generate:agents-md`.

For shortening or merging skills, use the [compact-context checklist](../compact-context/SKILL.md#mode-2-compact-a-project-skill) before editing. Report which trigger cases you ran and which you only read through.
