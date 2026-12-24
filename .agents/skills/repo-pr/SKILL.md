---
name: repo-pr
description: Use when preparing, opening or updating a pull request, writing its description, or working out why its CI checks fail or did not run.
disable-model-invocation: true
---

# Pull requests

If this skill's folder has `references/host.md`, read it for this repository's paths, commands and extra rules.

Commit, push, open, edit, mark ready or merge only what the request names. "Prepare a PR" means a verified diff and a written description, not a published PR.

## Prepare

1. **Settle the scope.** Read `git status --short`, `git log --oneline origin/main..HEAD` and `git diff --stat origin/main...HEAD`. Work on a branch other than `main`. Other agents may share this checkout, so list uncommitted files you did not change and do not stage, format or stash them. Look for secrets, private content and debug code. Read the full `git diff origin/main...HEAD`, then `git diff HEAD` and relevant untracked files. Check the actual patch against the requested scope before preparing the description.
2. **Update the manual testing guide**, if the repository keeps one, for each new or changed feature.
3. **Verify** with the repository's verify script and the gates in `AGENTS.md` for the change. Check which jobs CI really runs, and run locally what it skips. If a check fails, see whether `origin/main` fails too. Fix what the branch broke and report the rest.
4. **Write the description** from the PR template, if there is one, in a file outside the repository. Delete its comments, example rows and unused sections.
   - Title the PR with the result in plain words. Commits follow the repository's convention.
   - Give exact commands and real results. Anything you did not run stays **Not run** with the reason.
   - Name every migration, new environment variable, setup step and known gap.

## Publish, when asked

Use the repository's PR scripts if it has them. Otherwise:

| Request                      | Command                                                     |
| ---------------------------- | ----------------------------------------------------------- |
| Open a draft PR              | `gh pr create --draft --title "<title>" --body-file <file>` |
| Commit staged files and push | `git commit -m "<type>: <summary>"`, then `git push`        |
| Update the description       | `gh pr edit <number> --body-file <file>`                    |
| Mark ready for review        | `gh pr ready <number>`                                      |

Do not stage everything in a shared checkout. If a Git hook fails, fix the cause instead of using `--no-verify`.

## Read CI

Check the current conditions in `.github/workflows`. Repository visibility, event and draft status can skip jobs. Confirm actual results before claiming verification. Mark ready only on request.

Use `gh pr checks <number>`, then `gh run view <run-id> --log-failed`. Reproduce a failure locally before changing code. Report skipped jobs as skipped.

Finish with the PR link or description file, the check results and anything that blocks merging.
