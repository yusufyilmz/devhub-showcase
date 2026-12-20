# Shared devtools security review, 2026-12-20

Both findings from the local review of [@mydevstudio/devtools](../../public-packages/devtools/package.json) were fixed and retested in the source and the npm candidate. Registry checks and hosted publication were still pending.

The review started at `9912e7a100ecdb723c4dcd63d0c311057f4a2235` on `main` with local changes to the Figma register parser and its tests. The 256-file snapshot covered CLI execution, project paths, cleanup, configuration, local setup, Figma access, diagnostics, secret checks and packaging. The IDs match the private Codex report. The tests used fictional inputs and mocked network responses.

## Changes and regression evidence

| ID | Severity | Local result |
| --- | --- | --- |
| F1 | Medium | [External link checks](../../public-packages/devtools/links/check.ts) now report the document, line, host and HTTP status or a fixed failure message. The [tests](../../public-packages/devtools/links/check.test.ts) verified that the issue object and output omit credentials, paths, query values, fragments and raw provider exceptions. The compiled check also omitted a fictional query value after a mocked HTTP failure. |
| F2 | Low | The [worktree scan](../../public-packages/devtools/shared/secret-scan.ts) reports unreadable files and directories using relative paths, continues scanning and returns exit code 2 for incomplete coverage. The [tests](../../public-packages/devtools/shared/secret-scan.test.ts) cover clean input, matches, read failures and mixed results. The packaged scanner returned 2 after a simulated read failure and omitted the clean result. |

## Verification

| Area | Local result |
| --- | --- |
| Regression tests | All nine focused tests passed after the fixes. The three shared packages passed 1,633 Vitest tests in 313 files. |
| Types and lint | All three package typechecks and `pnpm check:quick` passed. |
| Secret checks | Gitleaks 8.30.1 reported no matches in the package at its repository path, the three commits scanned under that path or any of the three extracted archives. A separate copy matched the project's Figma file identifier. It was confirmed against the project URL and the existing [allowlist](../../.gitleaks.toml). |
| Dependencies | Installed direct dependencies matched the lockfile. The devtools graph contained 148 runtime entries and 325 including development dependencies, all with SHA-512 integrity metadata. DNS blocked the local audits. The [GitHub validation job](https://github.com/yusufyilmz/mydevstudio/actions/runs/50637582347/job/156250232925) ran `pnpm check:security` and reported no known vulnerabilities. |

## Release rehearsal

The [consumer checks](../../public-packages/devtools/pack/npm-packages.node-test.mjs) passed offline using a temporary store populated from the local pnpm cache. npm dry-run checksums matched the tarballs installed in clean projects. The candidates had no lifecycle scripts or development dependencies. The workspace manifests remained private.

| Candidate | Files | Export keys | Checks |
| --- | --- | --- | --- |
| `@mydevstudio/devtools@0.1.0` | 291 | 19 | Three CLI entry points, standalone commands, declarations, presets and the optional build helper |
| `@mydevstudio/services@0.1.0` | 83 | 24 | Portable imports including HTTP and a second install with optional providers |
| `@mydevstudio/ui@0.1.0` | 596 | 239 | Component and stylesheet resolution, strict and non-strict TypeScript, and the [UI review](2026-12-20-shared-ui-security.md) |

## Follow-up

The first hosted run passed the audit and all 1,633 tests, then stopped because the temporary consumer added optional providers to a frozen lockfile. Publication was skipped. The [rehearsal](../../public-packages/devtools/pack/npm-packages.node-test.mjs) now allows only the disposable consumer to update its lockfile. The repository install remains frozen.

Check the latest [release validation on PR #270](https://github.com/yusufyilmz/mydevstudio/pull/270/checks) before merging. After an approved release, compare npm versions, integrity and provenance with the validated artifacts. No public publish was attempted during the local review.
