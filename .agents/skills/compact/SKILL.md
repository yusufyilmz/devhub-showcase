---
name: compact
description: "Use when the user says compact, or a session is long and needs its
  context freed; summarizes the conversation into decisions, changed files, open
  checks and next step."
---

# Compact the conversation

Agents without a built-in `/compact` (GPT, Codex) cannot free context themselves. This skill does it by hand: write one self-contained handoff file, then continue from a fresh session that reads only that file.

## Steps

1. Review the conversation. Use `git status --short` for the real list of changed files; do not rely on memory.
2. Write the summary below to `.agents/handoffs/<YYYY-MM-DD-HHMM>-<topic>.md`. One line per item. No narration, no pasted logs, no tool output.
3. Make it self-contained: a new session with no history must be able to continue from the file alone.
4. Tell the user: start a new session and say "read `<file>` and continue". Then stop; do not keep working in the old session.
5. On resume, read the file first, run `git status --short` to confirm it still matches, then do `Next`.

## Summary format

```text
Goal: <what the user is trying to get done>
Done: <results, one line each>
Decisions: <choices made and why, including things the user rejected>
Files: <changed paths, grouped by folder>
Open: <failed, blocked or unverified checks, each with the exact command>
Next: <the single next action>
Watch: <traps: staged vs unstaged state, backups or safety refs, commands that must not be piped>
```

## Rules

- Keep exact commands, branch names, commit hashes and error messages that are still needed. Drop everything else.
- Report failures and unfinished work as they are; never round them up to done.
- Keep user preferences and corrections from this session (for example "be short", "do not touch X").
- Add `.agents/handoffs/` to `.gitignore` if it is not there; handoffs are local scratch, not commits.
- Never include secrets, tokens or personal data.
- If nothing is open, say so in one line.
