---
name: compact-skills
description: "Use when a project skill's SKILL.md is too long, repeats other
  skills or AGENTS.md, or burns tokens; shrinks it by moving detail to
  references and dropping duplicates without changing behavior."
---

# Compact a project skill

Like `/compact` for a skill: keep what an agent must act on, move the rest one click away, drop what is duplicated or stale. Behavior must not change.

## When

- A `SKILL.md` is over about 6 KB or 120 lines, or loads long tables on every use.
- Two skills, or a skill and `AGENTS.md`, say the same thing.
- The user asks to shrink, trim, or compact a skill.

Not for creating a skill (use `create-skill`) or editing its rules.

## Steps

1. **Pick one skill.** Note its size: `wc -c .agents/skills/<name>/SKILL.md`. Never compact several at once.
2. **Snapshot behavior.** List its triggers, hard rules, commands, and paths. This list is the contract; every item must survive.
3. **Sort every section** into one of four buckets:
   - **Keep in SKILL.md:** trigger, ordered steps, hard rules, verification commands.
   - **Move to `references/<topic>.md`:** maps, tables, long examples, rarely needed detail. Leave a one-line pointer saying when to read it.
   - **Drop:** text repeated in `AGENTS.md`, `CLAUDE.md` or another skill (link instead); history, apologies, filler.
   - **Verify first:** any path, command or export name. Check it exists (`ls`, `git grep`); fix or remove it if not.
4. **Rewrite.** Short imperative lines, no intro prose, tables only when they replace paragraphs. Keep `name` and the trigger words in `description`.
5. **Check the contract.** Every item from step 2 is still in `SKILL.md` or a linked reference. Nothing was reworded into a different rule.
6. **Validate.** Run `pnpm cli:skills validate` and report before and after sizes.

## Output

Two lines: bytes before and after, and what moved where. Say if anything was dropped as stale.

## Rules

- Canonical files live in `.agents/skills`; do not edit `.claude/skills` or `.cursor/skills` copies.
- Do not delete a reference file that other files link to; `git grep` for the name first.
- If unsure whether a line is a rule, keep it.
