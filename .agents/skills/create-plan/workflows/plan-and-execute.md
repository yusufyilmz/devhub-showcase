# Write and execute a plan

## Write

1. Trace the current behavior from its entry point through validation, service, repository and UI. Use [repository-lookup](../../repository-lookup/SKILL.md) for discovery and read the matching source. Plans built on guessed paths fail at the first step.
2. Check whether the behavior already exists. Link the source and nearest test. Record it as verified only after observing the required result. Otherwise plan the missing check.
3. Order work by dependency: contracts, failing tests, implementation, wider checks, rollout. Keep each task small enough to review and verify alone. "Finish everything" cannot be verified.
4. Give each task exact paths, commands from the current `package.json` and an expected result. Cover owner isolation, secrets, package boundaries and older saved data where they apply.
5. For new or changed features, include the [manual guide](../../manual-feature-guide/SKILL.md).
6. If a task depends on something unavailable, such as a provider account, write the fallback and how it will be verified later.

## Execute

1. Check `git status --short` and preserve unrelated work. If the plan has no task IDs, add them in place without changing states or evidence.
2. Take the first unblocked open task. For behavior changes, see the test fail, make the smallest change and see it pass.
3. Tick the task with the check, environment and observed result. Record local, CI, preview and live provider evidence separately when required. If a required check cannot run, write **Not run** or **Blocked** with the reason and leave the box open.
4. If scope changes, edit the task text. Keep completed IDs so earlier references still work.
5. For work done by another agent, inspect its evidence before ticking the task.
6. Report what is done, what is blocked and the next task. Include the plan update with the code when a commit is requested.

## Decide whether it is done

| Situation | Task state |
| --- | --- |
| Code is written, CI is queued | A "tests pass" task stays open. |
| Unit test passes, browser flow not run | The unit task is done. The browser task stays open. |
| Service exists without an owner isolation test | A task that requires isolation stays open. |
| Behavior already existed and was verified | Done, with the file and test as evidence. |

A plan is complete when every required task is ticked with evidence and the docs match the delivered behavior. Merging, deploying and changing production data each need their own approval.
