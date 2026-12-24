---
name: save-tokens
description: "Use at the start of a task that needs more than a few tool calls, when a session is getting long, or when asked to spend fewer tokens. Covers how to search, read, run checks, use Notion and Figma, and when to move to a new session."
---

# Spend fewer tokens

If this skill's folder has `references/host.md`, read it for this repository's paths, commands and extra rules.

Every step sends the whole conversation again. A long session with many small steps costs more than anything else, so keep sessions short, steps few and results small. Never save tokens by skipping a needed check or hiding a failure.

## Before you start

1. Look for a plan or handoff in `.agents/plans` that covers the task. Trust its facts, and check only the ones you are about to change.
2. Decide what you need to know. Stop searching once you know it.
3. For a code change, read the related test first. It shows what done means.

## While you work

| Need | Do | Avoid |
| --- | --- | --- |
| Find a component, export, owner or guide | [Lookup](../repository-lookup/SKILL.md) with the exact name, `--limit 1 --max-tokens 1000` | `grep` across the whole repository |
| Find other text | Search one folder. Start with `-l`, or cap the output with `head` | Printing every match |
| Read a file over 300 lines | Find the line with `grep -n`, then read that range | Reading it whole, or `cat` |
| Read the same file again | Only after it changed, and only the changed part | Checking an edit that succeeded |
| See your changes | `git diff --stat`, then one file | A full `git diff` |
| Run checks | Affected tests first. Send output to a log in your temporary folder, print the exit code, and show only failures | Full logs from passing runs |
| Several independent facts | One message with several calls | One call per message |
| Notion | The exact card. For lists, a view with `filter_properties` | Opening cards one by one to find the right one |
| Figma | The exact node. List names and IDs before taking a screenshot | Screenshots of whole pages |

Keep the real exit code. Do not pipe a check into `head` or `tail`.

```sh
pnpm exec devtools check docs >"$TMPDIR/docs.log" 2>&1; code=$?; echo "exit $code"; [ "$code" = 0 ] || grep -nE "ERROR|error|FAIL|×" "$TMPDIR/docs.log" | head -20
```

If the same error survives two fixes, stop patching. Find the cause again before a third try.

When the required checks pass, stop. Do not polish working code that nobody asked you to change.

## Move to a new session

Suggest a new session when the topic changes, a piece of work is finished, or the conversation has been summarized once. First save what the next agent needs with the [handoff format](../compact-context/SKILL.md#mode-1-conversation-handoff): decisions, exact files, risks, checks and the next step. Then give the user a short prompt that points to that file.

## Answers

Lead with the result. Do not repeat the question, retell each step or paste output the user did not ask for. Always report failed and skipped checks.
