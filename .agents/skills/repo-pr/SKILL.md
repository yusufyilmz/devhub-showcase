---
name: repo-pr
description: Use when preparing, opening or updating a MyStudio pull request, writing its description, or working out why its CI checks fail or did not run.
disable-model-invocation: true
---

# MyStudio pull requests

Commit, push, open, edit, mark ready or merge only what the request names. "Prepare a PR" means a verified diff and a written description, not a published PR.

## Prepare

1. **Settle the scope.** Read `git status --short`, `git log --oneline origin/main..HEAD` and `git diff --stat origin/main...HEAD`. Work on a branch other than `main`. Other agents may share this checkout, so list uncommitted files you did not change and do not stage, format or stash them. Look for secrets, private content and debug code. Read the full `git diff origin/main...HEAD`, then `git diff HEAD` and relevant untracked files. Check the actual patch against the requested scope before preparing the description.
2. **Update the [manual testing section](../manual-feature-guide/SKILL.md)** of each new or changed feature.
3. **Verify** with `pnpm verify` and the [gates](../../../AGENTS.md#verification-gates) for the change. `pnpm pr:new` runs `verify` itself, and CI adds all typechecks, tests and builds once the PR is ready. While `browser-studio` in [ci.yml](../../../.github/workflows/ci.yml) is `if: false`, no PR runs browser tests, so run the affected Playwright specs [locally](../../../docs/testing.md#focused-runs). If a check fails, see whether `origin/main` fails too. Fix what the branch broke and report the rest.
4. **Write the description** from the [PR template](../../../.github/pull_request_template.md) in a file outside the repository. Delete its comments, example rows and unused sections.
   - Title the PR with the result in plain words, such as "Fix PageForge draft renames and public layouts". Commits use Conventional Commits.
   - Give exact commands and real results. Anything you did not run stays **Not run** with the reason.
   - Name every migration, new environment variable, setup step and known gap.

## Publish, when asked

| Request                      | Command                                            |
| ---------------------------- | -------------------------------------------------- |
| Open a draft PR              | `pnpm pr:new --title "<title>" --body-file <file>` |
| Commit staged files and push | `pnpm pr:commit-push "<type>: <summary>"`          |
| Update the description       | `gh pr edit <number> --body-file <file>`           |
| Mark ready for review        | `gh pr ready <number>`                             |

`pr:new` needs a clean tree. Without `--body-file` it skips the template. `pr:commit-push` formats changed files and runs `verify` first. Avoid `pr:stage-commit-push` in a shared checkout because it stages everything. If a Git hook fails, fix the cause instead of using `--no-verify`.

## Read CI

Check the current [CI](../../../.github/workflows/ci.yml) and [PR health](../../../.github/workflows/pr-health.yml) conditions. Repository visibility, event and draft status can skip jobs. Confirm actual results before claiming verification. Mark ready only on request.

Use `gh pr checks <number>`, then `gh run view <run-id> --log-failed`. Reproduce a failure locally before changing code. Report skipped jobs as skipped.

Finish with the PR link or description file, the check results and anything that blocks merging.
