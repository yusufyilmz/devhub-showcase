# Write and execute a plan

## Write

1. Read `AGENTS.md`, the owning app's `AGENTS.md`, the [engineering conventions](../../../../docs/conventions.md), the [architecture](../../../../docs/architecture.md) and the skills for the area. Trace the current behavior from its entry point through validation, service, repository and UI. Use [repository-lookup](../../repository-lookup/SKILL.md) for discovery and read the matching source. Plans built on guessed paths fail at the first step.
2. Check whether the behavior already exists. Link the source and nearest test. Record it as verified only after observing the required result. Otherwise plan the missing check.
3. Order work by dependency: contracts, failing tests, implementation, wider checks, rollout. Keep each task small enough to review and verify alone. "Finish everything" cannot be verified.
4. Write each step as numbered actions: the test to add with its cases and assertions, the failure you expect, the change with its names and signatures, the rerun and the wider checks. Give exact paths, commands from the current `package.json` and the expected output. Cover owner isolation, secrets, package boundaries and older saved data where they apply.
5. For new or changed features, include the [manual guide](../../manual-feature-guide/SKILL.md).
6. If a task depends on something unavailable, such as a provider account, write the fallback and how it will be verified later.

### Record findings

Write for a capable engineer who has never seen this repository and has only the plan. If you had to open a file, run a search or read a guide to learn something the work depends on, put the answer in **Codebase findings**.

- Record facts, not pointers. "See `save.ts` for validation" makes the executor read it again. "`savePage(input: SavePageInput)` at `save.ts:42` rejects a stale `revision` with `ConflictError`" does not.
- Quote the lines that matter exactly. Do not paste whole files or write out function bodies that the signature and test already determine.
- Include negative results, such as "no other importers", with the search used. They cost the most to rediscover.
- Separate what you observed from what you infer. Never fill a gap with a guess.
- Leave out secrets, private data and environment values.
- Finish with `shasum` for every file in the findings, so the executor can tell which facts still hold.

Before handing over, read each task as the executor. If it would need a search or a file outside the findings, add the missing fact. Check that names and signatures match across steps, and remove lines such as "handle edge cases" that decide nothing.

## Execute

1. Check `git status --short` and preserve unrelated work. If the plan has no task IDs, add them in place without changing states or evidence.
2. Read the whole plan once, then list the files that changed since it was written:

   ```sh
   grep -E '^[0-9a-f]{40}  ' <plan-path> | shasum -c --quiet
   ```

   No output means the recorded files are unchanged. New files are not covered, so rerun a recorded caller search before moving, renaming or removing an export. For a file reported as `FAILED`, re-read the affected lines and correct the findings, unless a completed task explains the change.
3. Work from the findings. Do not repeat the planner's searches or open unchanged files for background. Open a file when you are about to edit it, and then only the lines you need. If a fact is missing or wrong, look up that fact and add it to the findings for the next reader.
4. Take the first unblocked open task. For behavior changes, see the test fail, make the smallest change and see it pass.
5. Tick the task with the check, environment and observed result. Record local, CI, preview and live provider evidence separately when required. If a required check cannot run, write **Not run** or **Blocked** with the reason and leave the box open.
6. If scope changes, edit the task text. Keep completed IDs so earlier references still work.
7. After finishing a task, refresh the checksums of the files it changed and correct any findings it made untrue. For work done by another agent, inspect its evidence before ticking the task.
8. Report what is done, what is blocked and the next task. Include the plan update with the code when a commit is requested.

## Decide whether it is done

| Situation | Task state |
| --- | --- |
| Code is written, CI is queued | A "tests pass" task stays open. |
| Unit test passes, browser flow not run | The unit task is done. The browser task stays open. |
| Service exists without an owner isolation test | A task that requires isolation stays open. |
| Behavior already existed and was verified | Done, with the file and test as evidence. |

A plan is complete when every required task is ticked with evidence and the docs match the delivered behavior. Merging, deploying and changing production data each need their own approval.
