---
name: repo-workflow
description: Use when setting up the MyStudio workspace, choosing which checks to run for a change, or diagnosing a failing install, check, build or CI run.
---

# MyStudio setup and verification

## Set up

Follow [Start locally](../../../README.md#start-locally) with the Node version in `.nvmrc` and the pnpm version in `package.json`. The README also lists the [database](../../../README.md#local-database-commands) and [everyday](../../../README.md#everyday-commands) commands. These are easy to miss:

- `pnpm start` runs `pnpm --filter devstudio start` to serve the built app.
- `pnpm --filter storybook-app storybook:kill` stops Storybook on port 6006 and `storybook:clean` deletes its optimizer cache. Port 6006 may hold someone else's session, so check before stopping it.

## Choose checks

1. Start with the smallest check that covers the changed behavior. Use the [verification gates](../../../AGENTS.md#verification-gates) by change type and [focused runs](../../../docs/testing.md#focused-runs) for one unit or browser test.
2. During implementation run `pnpm lint` and focused tests. For a small change, follow the targeted gates and report skipped checks. For larger changes and before a PR, run `pnpm verify` and the affected builds. If the affected selection looks incomplete, also run `pnpm test` and `pnpm typecheck`. See [standard checks](../../../docs/testing.md#standard-checks).
3. After changing exports or catalog inputs, run `pnpm generate:catalogs` and `pnpm check:catalogs`.
4. If the task is only to verify, leave out commands that write, such as `lint:fix`, `format` and `clean`.

## Diagnose a failure

1. Read the failing lines of the full log, not only the summary. For a hosted run, use `gh run view <run-id> --log-failed` and find the job in [CI](../../../.github/workflows/ci.yml).
2. Run that one check locally with the same versions and frozen dependencies. [Diagnose failures](../../../docs/testing.md#diagnose-failures) covers browser ports and reports.
3. Check `git status` and whether `origin/main` fails too. This separates the change from local edits and older failures.
4. For diagnosis alone report the cause and evidence. When a fix is requested, correct the cause and rerun the failed check. Preserve the existing checks and assertions.

Report each command with its actual result, including skipped and blocked checks. To publish the change, continue with [repo-pr](../repo-pr/SKILL.md).
