# Move public packages to shared and rename internal packages

**Decision** — Keep the CLI, UI and services private under `public-packages/`. [Changesets](../../docs/deployments.md#npm-package-checks) manages each version and changelog independently. Use `@internal/*` for private libraries and tools in `packages/` and `tools/`.

| Workspace | Current package | Role |
| --- | --- | --- |
| [public-packages/devtools](../../public-packages/devtools/package.json) | `@mydevstudio/devtools` | CLI, generators and shared development presets |
| [public-packages/ui](../../public-packages/ui/package.json) | `@mydevstudio/ui` | Live UI for Studio and Storybook |
| [public-packages/services](../../public-packages/services/package.json) | `@mydevstudio/services` | One package for auth, billing, Redis cache, rate limiting and notifications |
| 8 packages in `packages/*` and 1 tool in `tools/*` | `@internal/<name>` | Private workspaces in their original directories |

**Publication** — The migration check found UI, services and the earlier `@mydevstudio/dev-tools` name at `0.1.0` on npm. The new `@mydevstudio/devtools` name returned 404. Its first minor changeset proposes `0.1.0`. Confirm npm access before merging the release PR.

**Goal** — A developer can install each package independently. Existing UI subpaths become imports such as `@mydevstudio/ui/button` and `@mydevstudio/ui/foundation.css`. Keep the `devtools`, `cli-agents` and `cli-lookup` executable names and the original seven CLI helpers. Add the [shared presets](../../public-packages/devtools/README.md#shared-presets) to the same package.

## Internal package names

Keep the existing package name after the slash. Biome and TypeScript presets now live in [devtools](../../public-packages/devtools/package.json). Keep `private: true`, `workspace:*` dependencies and public subpaths. For example, `@shared/lib/services/profile` becomes `@internal/lib/services/profile`.

| Directory | Target names |
| --- | --- |
| `packages/` | `@internal/assistant`, `@internal/config`, `@internal/lib`, `@internal/pageforge`, `@internal/runtime`, `@internal/trello`, `@internal/types`, `@internal/utils` |
| `tools/` | `@internal/test` |

The former environment and translation workspaces are now `@internal/config/env`, `@internal/config/i18n` and `@internal/config/i18n/react`. Keep server validation and React bindings on separate entry points.

Keep the names and directories of `my-dev-studio`, `storybook-app` and the workspace root unchanged.

## CLI and private packages

1. Discover `public-packages/*` in [pnpm](../../pnpm-workspace.yaml), [Vitest](../../vitest.config.mts), [repository lookup](../../public-packages/devtools/lookup/repository.test.ts), Turbo, CI and repository checks. Keep [UI boundary tests](../../public-packages/ui/src/boundaries.test.ts) and package checks independent of private dependencies. Skip empty private placeholders during catalog generation.
2. Run the CLI from [public-packages/devtools](../../public-packages/devtools/README.md). Keep the TypeScript, Biome and tsdown presets with their owners and check presets in [configs](../../public-packages/devtools/checks/configs/). [Pack the defaults](../../public-packages/devtools/pack/pack-templates.ts) into `dist`. [Resolve check overrides](../../public-packages/devtools/shared/configs.ts) and design baselines from the [Studio configuration](../../public-packages/devtools/mydevstudio/configs/). Keep tsdown optional for CLI users.
3. In [generator settings](../../repo-cli.json), keep `scope` at `@internal` and set `devToolsVersion` to `workspace:*`. Keep workspace dependencies, imports, aliases, mocks, Next.js transpilation, checks, [Storybook aliases](../../apps/storybook-app/.storybook/tooling/monorepo-aliases.ts), CI, agent rules and guides in sync. Run `pnpm install --offline`, `pnpm generate:artifacts` and `pnpm install --frozen-lockfile` after package changes.
4. Run `pnpm test:publish` to [check the archives](../../public-packages/devtools/pack/npm-packages.node-test.mjs). Build [temporary public copies](../../public-packages/devtools/pack/candidate.mjs) using each private manifest's version. Run all three publication previews offline with `--dry-run`, a disabled registry address and no credentials. Check the name, version and archive checksum before installation. Verify all three CLI commands, the agent preview, installed check defaults, preset imports and strict TypeScript declarations in a disposable project. Check the CLI without tsdown before installing the optional peer and using the library build helper. Install the UI archive separately and verify every exported entry, including CSS. The [GitHub workflow](../../.github/workflows/publish.yml) separates read-only archive validation from release PR creation and npm publication on `main`.

## Services migration

1. Keep a single private [services workspace](../../public-packages/services/README.md). Expose `/auth`, `/billing`, `/cache`, `/cache/memory`, `/rate-limiter` and `/notifications` plus specific browser, server and worker paths. Use a flat folder for each service. Keep index files limited to exports. Install optional providers only where needed.
2. Keep account provisioning, local login settings, Google origin and validated Supabase configuration with the host. Preserve server verification, session refresh, origin checks, sign-out on failure and owner guards. Use `@mydevstudio/ui/billing` for reusable controls and `@mydevstudio/services/billing` and its subpaths for metering and Stripe. Studio owns session binding, account actions, portfolio rules, plan limits, the storage adapter, credentials and signed webhook verification. Studio quota policies remain in `@internal/lib/services/rate-limits`.
3. Exercise all installed entry points in the [services manifest](../../public-packages/services/package.json). Check the portable paths, including the in-memory cache and rate limiter, without optional providers. Then install the providers and exercise Redis and the server paths. Compare strict type diagnostics with Next.js and Supabase alone. Resolve upstream declaration incompatibilities before publication. Run auth route, callback, billing, job and notification tests with affected typechecks and application builds.

## UI migration

1. Replace the placeholder with the existing UI source in one move. Update the manifest, repository directory, workspace consumers, subpaths, CSS imports, Next.js, Tailwind, [Storybook](../../apps/storybook-app/.storybook/main.ts), [Figma discovery](../../figma.config.json), Code Connect, [effects checks](../../public-packages/devtools/checks/ui-effects/check.ts), both apps' Turbo inputs and all 28 public asset symlinks. Preserve story IDs and component subpaths. Keep media out of npm archives.
2. Replace the empty-package check with a clean UI consumer install and update the CLI host integrations. Regenerate references, catalogs, agent guides and the lockfile. Run the verification table below and check for stale UI paths and imports. Keep all workspaces private until an individual release is approved.

## Local verification before the moves and renames

These results cover the original paths and names. Repeat the checks after migration.

Tested on `main` at `560d2902` with local changes, Node 26.13.1 and pnpm 12.26.0. The CLI build ran in a temporary copy to preserve the existing `dist` directory. Fresh consumers installed the archives offline with scripts disabled.

| Check | Result |
| --- | --- |
| [UI package contents](../../public-packages/ui/src/boundaries.test.ts) | The new test caught 111 development files before the fix. All 238 exports remained available after exclusion. The compressed download fell from 5,787,431 to 334,067 bytes. All 28 Studio and Storybook asset links still resolve. |
| [UI integration](../../public-packages/ui/README.md#use-it-in-a-nextjs-app) | Next.js 16, React 19 and Tailwind 4 built the example with `next build --webpack`. Confirmed the rendered button, theme attributes and CSS. Default Turbopack was blocked from binding its worker port here. |
| [CLI integration](../../public-packages/devtools/README.md#use-in-another-repository) | Three executables and seven JavaScript exports worked. Strict TypeScript initially failed to resolve `@turbo/gen`. It passed with that dependency installed by the package. Agent preview and lookup of a fixture symbol passed. |
| [Design data](../../public-packages/devtools/pack/pack-templates.ts) | The scanner flagged a Figma file identifier in a copied snapshot. The CLI now reads project baselines from the selected host. The installed command checked 226 components. Gitleaks found no issues in either final archive. |

All 133 focused tests passed, as did both package typechecks, catalog, architecture, boundary, documentation and link checks. After the concurrent theme formatting changes, `pnpm check:quick` and `pnpm verify` passed. Verification included 1,024 UI tests and 421 CLI tests. The npm audit found no known vulnerabilities. Repeat on the release commit.

## Local release rehearsal before Changesets

During this earlier rehearsal the workspaces were private at `0.0.0`. The [archive tests](../../public-packages/devtools/pack/npm-packages.node-test.mjs) used a temporary version of `0.1.0`, resolved the catalog and built entry points with pnpm, omitted development dependencies and scripts, and included the [UI](../../public-packages/ui/docs/npm.md), [CLI](../../public-packages/devtools/docs/npm.md) and [services](../../public-packages/services/README.md) consumer guides. The test compares each offline npm preview with the exact archive installed in a fresh project.

- The UI ships source for the consuming app to compile. All 239 entries resolved and passed strict and Next.js default type checks. A separate Next.js production build with Turbopack rendered the example button, theme attributes and Tailwind CSS.
- All 23 services entries loaded with the providers installed. The 12 portable entries also loaded and typechecked without any provider. With providers, strict declaration checks matched the errors from Next.js and Supabase alone.
- The CLI verified 19 exports, three commands, presets and a standalone project without Git. Clean npm installs of each package passed dependency audits. The local rehearsal does not select release versions or grant publishing access.

The final rehearsal archives were 329,997 bytes for UI, 135,996 for devtools and 28,953 for services. Each passed its offline publication preview, checksum comparison, independent npm install, Gitleaks scan and dependency audit. A combined npm project with all optional providers installed also passed the runtime, example typecheck and audit. All 1,579 tests across the three shared workspaces, 48 focused Storybook tests, `pnpm verify` and `pnpm build:verify` passed locally. At the time of this rehearsal, the workflow had no publishing step.

## Release steps

1. **Confirm scope access.** After signing in, check the account with `npm whoami`. Verify the publishing account controls the `@mydevstudio` scope or has permission to publish each approved package. If the organization still needs to be created, obtain approval first. Check `npm view @mydevstudio/ui versions --json`, `npm view @mydevstudio/devtools versions --json` and `npm view @mydevstudio/services versions --json` before selecting versions. Keep the approved names and use local archives while access is pending.
2. **Prepare the public documentation.** Review all three package READMEs from an installed project. Replace repository-only relative links with accessible links or concise instructions. Use the approved names in install commands, imports and examples. Document UI source distribution, Next.js transpilation, CSS setup, host assets, Node 26 for the CLI and which checks need host tools or project files.
3. **Prepare release candidates.** Record the packages and bump types with `pnpm changeset`. Preview them with `pnpm changeset:status`. Review the generated release PR. Only the packaging step removes the private flag and sets public access on temporary copies. Preserve the CLI and services `publishConfig` mappings. Rebuild catalogs and the lockfile if names or dependencies change.
4. **Validate each exact archive.** Run the checks below in a clean checkout. Use separate empty directories outside the workspace for each install. Recheck the UI example with default Turbopack on a machine that permits local workers. Scan extracted files with `gitleaks dir --redact <directory>`. Inspect each archive using `npm publish ./<archive>.tgz --access public --dry-run` and verify the intended name, version and files.
5. **Publish only on explicit approval.** Merging the release PR authorizes the workflow to publish the tested archives for the selected packages. Verify registry integrity against the tested bytes and repeat the clean install from npm. If a release is faulty, stop rollout, restore the previous working version for consumers when available and issue a new patch version.

## Verification after the UI move and before release

| Check | Command or procedure | Acceptance |
| --- | --- | --- |
| Discovery | `pnpm --filter @mydevstudio/ui --filter @mydevstudio/devtools --filter @mydevstudio/services list --depth -1` and `pnpm --silent lookup Button --package @mydevstudio/ui --limit 1 --max-tokens 1000` | All three shared directories appear once. Lookup returns `@mydevstudio/ui/button`. |
| Internal workspaces | `pnpm --filter '@internal/*' list --depth -1`, `pnpm typecheck` and `pnpm test` | All 9 remaining internal names resolve once in their existing directories. Verify privacy, unchanged subpaths, host integrations and tests in both apps. |
| Package tests | `pnpm exec vitest run --project @mydevstudio/ui --project @mydevstudio/devtools --project @mydevstudio/services public-packages/services/src public-packages/ui/src/boundaries.test.ts public-packages/devtools/cli.test.ts public-packages/devtools/generators/cv.test.ts public-packages/devtools/checks/ui-effects/check.test.ts` | All three projects run, including archive and host snapshot tests. |
| Package types | `pnpm exec tsc --noEmit -p .` inside each directory | All three exit successfully. |
| Consumers | `pnpm build:studio`, `pnpm build:storybook`, `pnpm figma:parse`, `pnpm check:ui-effects` | Both apps build, all 28 links resolve, stories and mappings are discovered, and the effects check covers the moved components. |
| Workspace checks | `pnpm check:catalogs`, `pnpm check:boundaries`, `pnpm check:architecture`, `pnpm check:exports`, `pnpm check:imports`, `pnpm check:agents`, `pnpm check:skills`, `pnpm check:docs`, `pnpm check:links`, `pnpm check:quick`, `pnpm verify` | Confirm both scopes are included. Run `pnpm verify:full` before a PR. |
| Pack | `pnpm --dir public-packages/services pack --pack-destination <output>`, `pnpm --dir public-packages/ui pack --pack-destination <output>` and `pnpm --dir public-packages/devtools pack --pack-destination <output>` | Check names, versions, MIT licenses, resolved catalog versions and compiled CLI mappings. Reject `@internal/*` or `@shared/*` dependency entries, workspace protocols, app media, story fixtures and repository design snapshots. |
| Independent installs | `npm install /absolute/path/to/archive.tgz` in each consumer | Test all subpaths and examples with the approved npm names. Publish only the tested archives. |

## Execution checklist

The UI move and consumer checks are local. Publication still requires separate approval.

- [x] **P1.1** Exclude app media and development helpers while preserving UI imports and local assets.
- [x] **P1.2** Fix the installed CLI type declarations and separate host design data from the package.
- [x] **P1.3** Install both archives in fresh consumers and verify the examples and archive scans.
- [x] **P1.4** Cover all three scopes and `public-packages/*` discovery. Add private dependency checks, the UI placeholder and validation-only CI.
- [x] **P1.5** Move the CLI to `public-packages/devtools` as `@mydevstudio/devtools` and verify config resolution and executables.
- [x] **P1.6** Move UI to `public-packages/ui` as `@mydevstudio/ui` and verify imports, assets, stories and Figma mappings.
- [x] **P1.7** Refresh references, the lockfile and generated artifacts after the UI move. Verify workspace discovery and both app builds.
- [x] **P1.8** Rename the 16 internal packages to `@internal/*` with their consumers, generator defaults, checks and tests. Leave all 16 private.
- [x] **P1.9** Regenerate the lockfile, catalogs and guides after the internal rename. Check for stale names, run workspace tests and rebuild both apps.
- [x] **P1.10** Verify the private services package, cache, notifications and fixed-window limiter with both provider configurations.
- [x] **P1.11** Verify migrated auth consumers, session and cookie tests, Studio typecheck and production builds.
- [x] **P1.12** Verify the consolidated config workspace, environment schema, message catalogs and both apps after removing the env and i18n workspaces.
- [x] **P1.13** Verify the shared import restrictions, billing UI and server consumers, account isolation, checkout and webhook tests, and an isolated service install with and without Stripe.
- [ ] **P2.1** Confirm scope rights, release versions and consumer documentation for the approved names.
- [ ] **P2.2** Repeat the local rehearsal with approved versions on the release commit. Check the exact tarballs, clean installs, scans and builds before requesting publication.
- [ ] **P3.1** After explicit authorization, publish each tested archive and verify it from the registry.

## Completion evidence

| Task | Verified evidence |
| --- | --- |
| P1.1 | All 238 UI exports typechecked after removing 96 assets and 15 development files from the archive. All 28 host links resolved. |
| P1.2 | The installed CLI passed strict declaration checks for all seven subpaths. Its effects check used the host baseline and passed for 226 components. |
| P1.3 | Fresh local installs passed the CLI examples and the Next.js Webpack production build. Gitleaks reported zero findings for both extracted archives. |
| P1.4 | The 72 focused tests passed, including lookup, CLI and Storybook discovery, workflow permissions, catalog behavior and UI boundaries. The offline npm dry run matched the installed archive by name, version and SHA-512 checksum. The UI packing preview listed only its license and manifest. The GitHub job has only been checked locally. |
| P1.5 | pnpm test:publish installed the CLI offline in a fresh project. All three commands, the agent preview, bundled configuration, seven runtime exports and strict TypeScript declarations passed. The source import check also passed. |
| P1.6 | The private UI archive installed in a fresh project. All 238 runtime targets were preserved and all imports typechecked. Eight workspaces resolve the new name, all 28 asset links resolve and all 1,292 UI story IDs remain available. Local Code Connect parsing, 226 effects checks and 149 browser comparisons passed. No Figma edits or publication. |
| P1.7 | The frozen offline install, generated catalogs and agent guide, package lookup, workspace typecheck, Studio build and Storybook build passed. Button resolves to `@mydevstudio/ui/button` under `public-packages/ui/src`. |
| P1.8 | pnpm listed exactly 16 @internal packages. All are private. Workspace boundary checks covered 21 workspaces and the Studio and Storybook builds passed. |
| P1.9 | Frozen offline install, 20 catalogs, agent guide, docs, links, skills, all 21 dependency checks and both app builds passed. TURBO_CONCURRENCY=1 pnpm verify passed all 17 type and 17 test tasks after a CLI timeout under load. The CLI passed 425 tests. Gitleaks found no issues in the 142,596-byte CLI archive. |
| P1.10 | All 96 services tests passed. The archive ran with and without optional integrations, including Stripe. |
| P1.11 | Auth handlers, cookie refresh, session and callback tests passed. Studio passed typechecking, all 532 tests and the production build. |
| P1.12 | All 17 config tests passed, including environment, locales and messages. The Studio and Storybook production builds passed. |
| P1.13 | Import, boundary and export checks passed. Billing account, checkout, Stripe store and webhook tests passed locally. The isolated services checks covered both Stripe configurations. No live payments were made. |
