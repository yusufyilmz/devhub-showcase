# App deployments and free GitHub Actions

## When to read

Use this guide to check how CI selects a production release and to find the workflow that owns it. The [workspace CI](../.github/workflows/ci.yml) verifies the monorepo and deploys MyDevStudio on eligible main runs.

## What deploys

| Changed path | MyDevStudio deploy selection |
| --- | --- |
| `apps/my-dev-studio/**` | Selected |
| `packages/**`, `shared/**`, workspace build configuration and GitHub workflows/actions | Selected |
| Changes limited to Storybook or documentation | Skipped |

The [change selector](../shared/dev-tools/mydevstudio/ci/changes.ts) compares the full push range, includes previous paths for moves and deletions, and uses the merge base for PRs. Missing history selects Studio conservatively. In manual runs, `all` and `studio` select Studio. Deployment requires `main`.

**Verify** requires unit tests and a successful `pnpm build:verify` run covering production and Storybook. Code quality, secret scanning and the [advisory PR report](../.github/workflows/pr-health.yml) report separately. Draft PRs run lint, typechecks and unit tests until marked ready for review.

## npm package checks

[Check npm packages](../.github/workflows/publish.yml) is paused. Once re-enabled, the job runs only on pushes to `master` that match the workflow's path filters in a public repository. Run `pnpm test:publish` locally for the same checks. The workflow has read access and needs no npm credentials.

The CLI and services checks run `npm publish --dry-run` offline against a disabled registry address. They compare the reported name, version and checksum with each archive before installing it in a temporary project. Services tests cover imports with and without optional providers. The TypeScript check compares the provider-enabled install against the same Next.js and Supabase versions alone. The [UI check](../shared/dev-tools/pack/npm-packages.node-test.mjs) installs the private `@mydevstudio/ui` archive in a separate project, resolves every subpath and typechecks imports including stylesheets. The checks run locally without uploading a package or verifying registry access.

## Existing deployment target and configuration

| Application | Vercel project | Root directory | Public URL |
| --- | --- | --- | --- |
| MyDevStudio | `mydevstudio` | `apps/my-dev-studio` | [MyDevStudio](https://mydevstudio.vercel.app/) |

The [Studio deployment job](../.github/workflows/ci.yml) passes `VERCEL_TOKEN`, `VERCEL_ORG_ID` and the Studio `VERCEL_PROJECT_ID` to the [reusable deployment workflow](../.github/workflows/deploy-app.yml). That workflow checks for newer relevant main changes before publishing. The app's [Vercel configuration](../apps/my-dev-studio/vercel.json) disables native main deployments. Native PR previews use the ignored-build check to skip unaffected changes.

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
node shared/dev-tools/mydevstudio/ci/changes.ts --paths apps/my-dev-studio/src/app/layout.tsx
node shared/dev-tools/mydevstudio/ci/changes.ts --paths shared/ui/src/example.tsx
node shared/dev-tools/mydevstudio/ci/changes.ts --paths docs/example.md
```

See the [manual acceptance guide](testing/manual-testing.md#deployments) for links, expected results and the distinction between local tests, configuration changes and a real post-merge production deployment.
