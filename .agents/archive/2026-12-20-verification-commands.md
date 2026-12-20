# Faster commits, full verification and repository health

> Archived on 20 December 2026. Open items reflect the status at the time of archiving.

**Implemented locally on 2026-12-20.** The user stopped further checks and verification. The timing comparison and full validation remain open. No CI jobs changed.

## Which command to run

| When | Command | What it answers | Failure policy |
| --- | --- | --- | --- |
| Before committing | `pnpm check` | Are the staged files ready to commit? | Block on a failed check. |
| After a change | `pnpm verify` | Do repository checks, affected typechecks and affected tests pass? | Stop on the first failed stage. |
| Before opening a PR | `pnpm verify:full` | Does the whole project pass checks, tests, builds and maintenance audits? | Stop on the first failed stage. |
| During maintenance, for example weekly or after a dependency upgrade | `pnpm check:health` | What needs attention across the repository? | Collect findings and continue. Fail if collection or writing the report is incomplete. |

Both verification modes share `//#verify:checks`, including Turbo’s `//#check:static`. The commit hook uses the preparation mode of `check`.

Use **→** for a required wait and **∥** for jobs that may overlap. Turbo schedules up to five ready tasks at once, with its interactive view in a terminal. Tools can also start their own workers.

## 1. Fast staged checks

```text
pnpm check          staged paths → [Biome ∥ Markdown lint ∥ Gitleaks ∥ relevant guards]
Git pre-commit      lint:staged → relevant preparation → check:secrets
```

- Make `pnpm check` read-only. Check the Git index, including partial commits. Run Biome for supported staged files, `markdownlint-cli2 --no-globs` for staged Markdown/MDX, and `pnpm check:secrets` for the staged diff. Use the existing lint-staged file rules without fix flags. Skip empty path groups. An empty index diff prints “Nothing staged” and exits without claiming the project passed.
- Keep `.husky/pre-commit` → `pnpm precommit`. It lists root scripts for `devtools precommit`, starting with `lint:staged` so fixes apply once. Keep fixes on a given file in order. Never run two writers on the same file. Scan secrets after the final staged content is ready. Do not call the read-only lint pass again.
- Share the guard selection in both modes. Keep `checkStagedSkills` for affected skills and inbound references. Check catalogs and the generated agent guide when inputs or outputs could change. Include manifest, source export, documentation, template, generator, alias and policy changes, including removals and renames. Only skip work proven unrelated. Unknown scope keeps the full guard.
- Read-only guards use `check:catalogs` and `check:agents` against staged content. On a partial commit, never regenerate from unstaged inputs. Preserve the existing clean preparation order when needed, `generate:catalogs` → `check:catalogs` → `agents`. Stop for review if generated files change. Never stage unrelated edits.
- Keep the ordinary path local. Exclude project-wide lint, type checks, tests, builds, registry audits and maintenance scans. Avoid a full index checkout for ordinary changes when a narrower staged snapshot is proven equivalent.

A whole-repo `check:quick` alias would be simpler to implement, but still scans unrelated files and can fail on unrelated work. Keep `pnpm check:quick` for editing before staging. It schedules `check:lint`, `check:complexity` and `check:exports` in parallel. Preserve the former full offline `check` as `pnpm check:project` for callers that require all nine static checks followed by types.

## 2. Affected and full verification

```text
pnpm verify
  [9 static checks ∥ check:security ∥ check:secrets]
  → typecheck:affected → test:affected

pnpm verify:full
  [9 static checks ∥ check:security ∥ check:secrets]
  → typecheck → test → build:verify → audit:quality
```

Keep these eleven scripts in **one** parallel group. The table rows describe purpose, with no waits between rows.

| Purpose | Scripts |
| --- | --- |
| Code | `check:lint`, `check:complexity`, `check:exports` |
| Dependencies | `check:architecture`, `check:circular` |
| Repository | `check:agents`, `check:links`, `check:skills:validate`, `test:agent-authoring` |
| Security | `check:security` (high or critical dependency findings), `check:secrets` (staged Gitleaks scan) |

Root TypeScript finishes before workspace type checks. Workspace type checks and builds wait for their own dependency tasks. Workspace tests can overlap. Keep the heavy stages separate so a test failure prevents a build. In the original full run Turbo selected 18 workspace type checks, 18 test scripts and 14 builds. Discover these counts dynamically.

Run repository checks directly even on a clean index. Avoid calling the staged wrapper or health report. Keep the staged secret scan as a second line of defense. The separate CI scan covers committed history. Playwright remains a separate fixture-backed check for relevant changes.

## 3. Detailed health report

`pnpm check:health` reads the direct dependencies of `//#health:tasks` from `turbo.json`. Use `pnpm check:health --list` to preview them. The original `pnpm check:health` alias still works.

Turbo continues through findings and schedules a shared source scan for unused CSS, file size and TODOs. Each detailed check records its result in a temporary directory. The parent writes `reports/health/latest.md` and `latest.json` once. Missing build output is skipped. Missing results and collection failures are incomplete. Keep raw logs and secrets out of the report.

## Push, CI and compatibility

| Trigger | Keep this behavior |
| --- | --- |
| Quick commit helper | `pnpm verify:affected` runs `check:quick` → `typecheck:affected` → `test:affected`. |
| Git push | Changed Biome checks → relevant Markdown lint → affected links → root TypeScript → `turbo run typecheck test --affected` together. Keep the full fallback for an unknown base. |
| PR creation | `pr:prepare --require-clean` → `verify:full` → push → draft PR. Keep Git hooks active. |
| CI | Retain separate quality, test, build and Storybook jobs. Keep `check:ci`, draft handling, PR quality, history scanning and deployment rules intact. |
| Strict maintenance | `pnpm verify:full` runs `audit:quality` after both builds pass. Its five parallel checks are package lint, duplicates, both depchecks and unused dependencies. Keep this blocking option separate from advisory health. |

The commit-and-push helpers also run `verify:affected` before committing. Measure that path separately from a normal commit. Do not bypass hooks or remove safety checks to improve timing.

## Implementation and verification

Baseline is the working tree on `main` at `01a12502`, including pending edits. Source inspection and Turbo dry runs confirm the existing groups of 9, 11 and 15. The initial focused run passed 120 tests using `--maxWorkers=4` to align the two Vitest projects. Both tooling type checks passed. The added health failure tests reproduced two failures before the collector fix. The follow-up run, full health report, and timing comparison were stopped or omitted at the user’s request.

The root `package.json` and `turbo.json` own command membership. Keep checks and their tests in `public-packages/devtools/checks`. Use `repo-cli.json` for project settings. Disable caching for tasks that depend on the index or live scans. Keep staged paths, snapshot details and reports out of shared caches. Revert the script wiring and Turbo group changes together if existing callers or hook protections regress.

Use temporary Git fixtures for write-mode checks. Compare five warm runs before and after on the same machine for one staged code change, one Markdown edit, a partial commit and a changed export. Record median time and invoked commands for manual checks and the hook separately. Require a faster ordinary commit and unchanged protection for affected inputs. If selection misses an input, restore the conservative guard before rollout.

## Execution checklist

- [ ] **P1.1** Capture baseline times and command traces. Check existing consumers before changing the meaning of `check`.
- [x] **P1.2** Add failing contract tests in `public-packages/devtools/checks/cli.test.ts` and `public-packages/devtools/health/repository.test.ts` for exact group membership, staged scope and absence of duplicate runs. Run `pnpm exec vitest run --project @mydevstudio/devtools public-packages/devtools/checks`.
- [x] **P2.1** Add staged fixture tests in `public-packages/devtools/checks/check-staged.test.ts`. Cover partial files, deleted inputs, no staged changes, generated drift, missing tools and a synthetic staged secret. Prove the existing implementation fails the new cases.
- [x] **P2.2** Wire the shared runner and read-only Turbo tasks. Preserve the hook’s fixes and generated-file protections. Pass the staged tests and confirm unrelated edits and the manual index stay untouched.
- [ ] **P2.3** Change the health group and test `public-packages/devtools/health/{collect,turbo,report}.ts`. Verify all 16 results, skipped build, failed collection, redaction and one report writer. Keep `public-packages/devtools/checks/check-verify.test.ts` green.
- [ ] **P3.1** Run `pnpm exec vitest run --project @mydevstudio/devtools --maxWorkers=4 public-packages/devtools/checks public-packages/devtools/pr`. Run `pnpm exec turbo run '//#health:tasks' --dry=json` and compare Turbo dry runs and exercise `pnpm prepush --dry-run` in fixtures. Confirm no skipped security checks or duplicate writers.
- [x] **P3.2** Update `README.md`, `docs/testing.md`, `public-packages/devtools/README.md`, the repo-setup workflow and services references, and the create-plan template. Route existing full-check guidance to `check:project`. Update generated instructions via their sources if needed.
- [ ] **P3.3** Run `pnpm check:docs`, `pnpm check:links`, `pnpm check:skills`, `pnpm check:quick`, `pnpm verify:affected`, `pnpm check:project`, `pnpm verify`, `pnpm verify:full` and `pnpm check:health`. Inspect exit codes, reports and elapsed times. Review CI compatibility and the scoped diff before rollout.

## Completion evidence

| Task | Verified evidence |
| --- | --- |
| P1.2 | Three new contract assertions failed before the script changes. The focused run then passed for both tooling projects. |
| P2.1 | Four disposable Git tests failed before implementation. Existing preparation tests cover generated drift, skill references and partial commits. |
| P2.2 | Focused tests passed for read-only partial files, literal Markdown paths, generated guards, missing tools and the synthetic staged secret. The fixture recorded one lint pass before the secret scan. |
| P3.2 | Updated root, testing and CLI guides, setup references and plan template. Existing full-project instructions use check:project. |
