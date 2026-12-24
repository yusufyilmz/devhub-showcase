# App deployments and free GitHub Actions

## When to read

Use this guide to check how CI selects a production release and to find the workflow that owns it. The [workspace CI](../.github/workflows/ci.yml) verifies the monorepo and deploys Mystudio on eligible main runs.

## What deploys

| Changed path | Mystudio deploy selection |
| --- | --- |
| `apps/devstudio/**` | Selected |
| `packages/**`, `public-packages/**`, workspace build configuration and GitHub workflows/actions | Selected |
| Changes limited to Storybook or documentation | Skipped |

The [change selector](../public-packages/devtools/mystudio/ci/changes.ts) compares the full push range, includes previous paths for moves and deletions, and uses the merge base for PRs. Missing history selects Studio conservatively. In manual runs, `all` and `studio` select Studio. Deployment requires `main`.

**Verify** requires unit tests and a successful `pnpm build:verify` run covering production and Storybook. Code quality, secret scanning and the [advisory PR report](../.github/workflows/pr-health.yml) report separately. Draft PRs run lint, typechecks and unit tests until marked ready for review.

## npm package checks

[Publish npm packages](../.github/workflows/publish.yml) checks feature PRs that touch public packages or release inputs. `pnpm verify:changeset` compares the working tree with the merge base of `origin/main` or `--since <ref>`. It includes committed, staged, unstaged and untracked changes. Each changed public package needs a new or updated `.changeset/*.md` file naming it with a patch, minor or major bump and a summary. One file can cover several packages. Existing unchanged notes, empty changesets and `none` bumps do not count.

The command skips private workspaces, tests, stories, internal tooling and documentation outside the published guides. The read-only CI job separately checks boundaries, audits dependencies, typechecks and tests all three packages, and rehearses npm installation. Run `pnpm test:publish` for the archive rehearsal alone.

### Release a package

1. Run `pnpm changeset` in the feature branch. Select only the affected packages and write a short note for consumers. Use patch for a fix, minor for a compatible feature and major for a breaking change. Include the generated file under `.changeset/` in the feature PR. Preview pending versions with `pnpm changeset:status`.
2. Merge the feature PR. The [Changesets action](https://github.com/changesets/action) runs `pnpm changeset:version` on a release branch. It opens or updates a PR that removes the notes and updates each selected manifest and `CHANGELOG.md`. The [configuration](../.changeset/config.json) versions the three public packages independently and excludes apps and internal packages.
3. Review the versions and changelogs in **chore: release shared packages**. The bot puts `[skip ci]` on its generated commit to [skip PR workflows](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/skip-workflow-runs). If you add required status checks to `main`, revisit this setting because skipped workflows can leave required checks pending.
4. Merge the release PR into `main` to start publishing automatically. Keep `[skip ci]` out of the final merge or squash message. On a push to `main`, the workflow [looks up the PR for that commit](https://docs.github.com/en/rest/commits/commits#list-pull-requests-associated-with-a-commit). It requires a merged PR from the GitHub Actions bot's `changeset-release/main` branch in this repository, with the exact pushed commit as its merge SHA. An approval, a closed PR, a force push or a regular feature merge cannot publish.

The workflow validates the merged code and compares it with its first parent. It selects a package only if a removed changeset names it and its stable version increased. A manual version edit alone cannot trigger a release. Missing history and invalid versions for a selected package fail validation.

On the release branch, run `node public-packages/devtools/mystudio/pack/release.mjs --check-version "$(git rev-parse origin/main)"` to preview selection without contacting npm. For example, `releases=ui` selects UI alone. An empty `releases=` skips publication. To rehearse versioning locally, use a disposable checkout because `pnpm changeset:version` edits manifests and consumes pending notes.

For a [local release](../public-packages/devtools/README.md#check-a-local-npm-release), preview with `pnpm devtools publish --force --dry-run`. The live command uses your npm account and prompts for 2FA when needed.

### Before an automated release

1. In GitHub **Settings → Actions → General**, enable **Allow GitHub Actions to create and approve pull requests**. Confirm publishing rights for the `@mystudio` scope and check each package's current version. Configure the GitHub `npm` environment for `main` and set any required reviewers.
2. Configure [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/) for each package using owner `yusufyilmz`, repository `mystudio`, workflow `publish.yml` and environment `npm`. Allow direct publication. If a new package needs an initial authenticated publish, put a short-lived granular token with the required package or scope write permissions in the environment secret `NPM_TOKEN`. Remove the secret after switching to trusted publishing.
3. Run `pnpm test:publish` to rehearse locally. The npm dry run uses an offline, disabled registry. The consumer installs need registry access or a populated pnpm store. Set `NPM_RELEASE_DIR` to a new temporary directory to keep the tested tarballs. Local rehearsal does not publish.

### What gets published

| Package | Contents verified in the consumer |
| --- | --- |
| [Dev tools](../public-packages/devtools/docs/npm.md) | Compiled CLI, declarations, templates and presets. The three commands run in a standalone app. |
| [Services](../public-packages/services/README.md) | Compiled modules and declarations. Tests cover portable imports and optional providers separately. |
| [UI](../public-packages/ui/docs/npm.md) | Compiled React modules, declarations and CSS plus styling guidance. All subpaths resolve without stories, tests or app media. |

The [packaging step](../public-packages/devtools/mystudio/pack/candidate.mjs) keeps the workspace version and removes development dependencies and scripts only in the temporary archive. On release merge, the validation job retains the exact archives that passed the [consumer tests](../public-packages/devtools/mystudio/pack/npm-packages.node-test.mjs). A separate job verifies their checksums, then checks each selected manifest and registry version before publishing with provenance. Only this job can request an OIDC token.

npm publishes packages individually. If a run stops after a partial release, rerun the failed job with the original artifacts. The [release script](../public-packages/devtools/mystudio/pack/release.mjs) skips an existing version with matching integrity and stops on different bytes. For a conflicting version, investigate the existing release and add a new changeset for that package. Confirm each released version and its provenance on npm after publication.

## Existing deployment target and configuration

| Application | Vercel project | Root directory   | Public URL                                  |
| ----------- | -------------- | ---------------- | ------------------------------------------- |
| Mystudio    | `mystudio`     | `apps/devstudio` | [Mystudio](https://mydevstudio.vercel.app/) |

The [Studio deployment job](../.github/workflows/ci.yml) passes `VERCEL_TOKEN`, `VERCEL_ORG_ID` and the Studio `VERCEL_PROJECT_ID` to the [reusable deployment workflow](../.github/workflows/deploy-app.yml). That workflow checks for newer relevant main changes before publishing. The app's [Vercel configuration](../apps/devstudio/vercel.json) disables native main deployments. Native PR previews use the ignored-build check to skip unaffected changes.

The Studio Vercel build copies linked public assets into real files and directories before Next.js packages them. Run `vercel build` in a disposable checkout when testing locally, since this step replaces the links in that checkout.

## Cutover and rollback

Check the selected app and Verify result for the release commit before changing hosting configuration. An app rollback and a database rollback are separate operations. Review the [manual deployment checks](testing/manual-testing.md#deployments) for release evidence.

## Free-only controls and their limits

- Every job requires a public repository and uses only standard `ubuntu-latest`. Jobs skip if the repository becomes private. Tests check this policy across all workflow files, including new jobs.
- Only the [Studio browser workflow](../.github/workflows/e2e.yml) uploads Actions artifacts, and it currently runs by manual dispatch only. CI has it switched off with `if: false` on the `browser-studio` job.
- The repository cache ceiling is **10 GB**, GitHub's included per-repository allowance. Verification jobs cache pnpm dependencies, the build job saves a Next.js incremental cache, and browser jobs only restore that cache; deployment jobs do not create additional caches. Do not raise the ceiling for this zero-spend policy.
- Actions are pinned to full commit IDs, Vercel CLI to a reviewed exact version, jobs have timeouts and PR verification cancels obsolete PR runs.
- A repository workflow cannot promise future pricing or enforce account-wide billing. For a hard stop, open [GitHub Budgets and alerts](https://github.com/settings/billing/budgets), choose Actions, set the budget to **$0** and enable **Stop usage when budget limit is reached**, where available. Verify the scope covers this repository/account. This personal-account setting is not exposed by the connected APIs and must be confirmed in GitHub's UI. No paid plan has been enabled by this work.
- Vercel hosting is separate from GitHub Actions. Check the target team's limits before changing the deployment workflow.

Primary references: [GitHub Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions), [budget enforcement](https://docs.github.com/en/billing/how-tos/set-up-budgets), [Vercel Git deployment controls](https://vercel.com/docs/project-configuration/git-configuration).

## Storybook on GitHub Pages

Use `pnpm --filter storybook-app build-storybook`; the static output is `apps/storybook-app/storybook-static`. The separate [Pages workflow](../.github/workflows/deploy-storybook.yml) builds and deploys on matching pushes to `main` or a manual run from `main`. Pages must use GitHub Actions as its publishing source. Keep deployed stories based on fictional fixtures; do not include production credentials or private data. When changing asset paths, verify both the Storybook manager and iframe under the repository subpath.

## Verification

Run `pnpm check` and `pnpm test` for workspace verification. Use actionlint for changes to GitHub workflow syntax and expressions.

Local selection previews do not deploy anything:

```sh
node public-packages/devtools/mystudio/ci/changes.ts --paths apps/devstudio/src/app/layout.tsx
node public-packages/devtools/mystudio/ci/changes.ts --paths public-packages/ui/src/example.tsx
node public-packages/devtools/mystudio/ci/changes.ts --paths docs/example.md
```

See the [manual acceptance guide](testing/manual-testing.md#deployments) for links, expected results and the distinction between local tests, configuration changes and a real post-merge production deployment.
