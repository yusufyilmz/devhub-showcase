---
name: repo-workflow
description: Use when setting up the workspace, choosing which checks to run for a change, or diagnosing a failing install, check, build or CI run.
---

# Setup and verification

If this skill's folder has `references/host.md`, read it for this repository's paths, commands and extra rules.

## Set up

Follow the setup steps in `README.md` with the Node version in `.nvmrc` and the pnpm version in `package.json`. Before stopping a dev server or Storybook, check that the port is not someone else's session.

## Choose checks

1. Start with the smallest check that covers the changed behavior. Use the verification gates in `AGENTS.md` by change type, and run one unit or browser test on its own first.
2. During implementation run lint and focused tests. For a small change, follow the targeted gates and report skipped checks. For larger changes and before a PR, run the verify script and the affected builds. If the affected selection looks incomplete, run every test and typecheck.
3. After changing exports or other generator inputs, run the generators and their checks.
4. If the task is only to verify, leave out commands that write, such as `lint:fix`, `format` and `clean`.

## Diagnose a failure

1. Read the failing lines of the full log, not only the summary. For a hosted run, use `gh run view <run-id> --log-failed` and find the job in `.github/workflows`.
2. Run that one check locally with the same versions and frozen dependencies.
3. Check `git status` and whether `origin/main` fails too. This separates the change from local edits and older failures.
4. For diagnosis alone report the cause and evidence. When a fix is requested, correct the cause and rerun the failed check. Preserve the existing checks and assertions.

Report each command with its actual result, including skipped and blocked checks. To publish the change, continue with the `repo-pr` skill.
