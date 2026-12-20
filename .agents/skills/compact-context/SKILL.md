---
name: compact-context
description: "Compact context in two modes: write a handoff summary when the user
  requests conversation compaction, a session summary or transfer to a fresh
  session; or shrink a project skill's entry file while preserving triggers,
  constraints, commands and behavior."
---

# Compact context

For a session summary, follow the requested focus, such as “keep the Figma node IDs”. Respect the host’s native compaction mode. For a request to shorten a skill, use Mode 2.

## Mode 1: Conversation handoff

1. Check the branch and `git status --short`. Separate your changes from earlier work.
2. Write the summary below. For a file handoff, save it to `.agents/handoffs/<YYYY-MM-DD-HHMM>-<topic>.md`. For a chat summary, return it directly.
3. Include the open acceptance criteria and the single next action.
4. For a file handoff, give the path and the resume instruction. Continue or pause as requested.
5. On resume, read the file first, run `git status --short` to confirm it still matches, then do `Next`.

```text
Goal: <what the user is trying to get done>
Done: <results, one line each>
Decisions: <choices made and why, including things the user rejected>
Files: <changed paths, grouped by folder>
Open: <failed, blocked or unverified checks, each with the exact command>
Next: <the single next action>
Watch: <traps: staged vs unstaged state, backups or safety refs, commands that must not be piped>
```

Rules:

- Keep exact commands, branch names, commit hashes and error messages that are still needed. Drop everything else.
- Report failures and unfinished work as they are; never round them up to done.
- Keep user preferences and corrections from this session (for example "be short", "do not touch X").
- Keep local scratch out of commits. Never include secrets, tokens or personal data.
- If nothing is open, say so in one line.

## Mode 2: Compact a project skill

Review one skill at a time.

1. Measure the entry file before editing. Use the same encoding before and after (the lookup CLI uses `cl100k_base`). Label byte counts from `wc -c` as bytes.
2. Before shortening or merging, make a checklist for each original trigger. Include required steps, permissions, stop conditions, checks, helper scripts and specialist references. Confirm commands, paths and exports against the checkout.
3. Keep the common workflow in `SKILL.md`. Link an existing owner for repeated instructions. Move specialized examples out only when a clear trigger tells the reader to open them. Keep invocation metadata and check incoming links before removing a reference.
4. Repeat one representative task per original trigger from the new entry point. Follow the links the task requires. Account for each checklist item as retained, moved (link its new location) or obsolete (cite the evidence). Restore missing steps or unreachable guidance before removing the old route.
5. Follow the [checks and behavior tests](../create-skill/workflows/create-and-evaluate.md#4-check). Report sizes, the checklist results and which cases ran.
