---
name: compact
description: "Write a local handoff when the user requests conversation
  compaction, a session summary for resuming work, or transfer to a fresh
  session."
---

# Compact the conversation

Use a handoff when the next session needs enough context to continue. If the host provides native compaction, follow the requested mode.

## Steps

1. Check the branch and `git status --short`. Distinguish your changes from earlier work.
2. Write the summary below to `.agents/handoffs/<YYYY-MM-DD-HHMM>-<topic>.md` when a file handoff is requested. For a summary in chat, return it directly.
3. Include the outstanding acceptance criteria and the next action.
4. For a file handoff, give the path and the resume instruction. Continue or pause as requested.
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
- Keep local scratch out of commits.
- Never include secrets, tokens or personal data.
- If nothing is open, say so in one line.
