# Development and verification workflow

1. Inspect the selected checkout, applicable instructions and existing changes. Use Node from `.nvmrc` and pnpm from the root manifest.
2. Pick the targeted check for the changed behavior from the [verification gates](../../../../AGENTS.md#verification-gates). Discover the owning Vitest project in its workspace config. For example, `pnpm exec vitest run --project @shared/utils packages/utils/src/helpers/url.test.ts` runs one file from the repository root.
3. When a persisted field changes, exercise the validator, import/save path and renderer with an older document that omits the field.
4. For Studio browser tests, build with `pnpm --filter my-dev-studio build:e2e`, then run `pnpm test:e2e`. Playwright starts the app on port 3100 and its fixture transport on 3101. Reserve port 3100 by stopping the Mezatonline dev server before running Studio browser fixtures. Use `pnpm --filter my-dev-studio test:ui` for the separate visual projects.
5. During implementation use `pnpm check:quick`; after a task use `pnpm verify:affected` and relevant builds. Confirm affected selection or use full checks. For a requested PR, run `pnpm verify`; install Gitleaks for the staged scan. Run `pnpm verify:full` for maintenance audits. Regenerate catalogs explicitly when inputs change. Record actual results, including skipped and blocked checks. See [CI](../../../../.github/workflows/ci.yml) and the [browser workflow](../../../../.github/workflows/e2e.yml) for hosted checks.

## Command reference

| Command | Purpose |
| --- | --- |
| `pnpm --filter my-dev-studio dev` | MyDevStudio on port 3001 |
| `pnpm --filter mezatonline dev` | Mezatonline on port 3100 |
| `pnpm --filter mezatonline test` | Marketplace unit tests |
| `pnpm --filter mezatonline test:db` | Marketplace database tests with local fixtures |
| `pnpm devstudio:db:start` / `pnpm mezatonline:db:start` | Start the owning local Supabase project |
| `pnpm storybook` | Current UI and shared theme on port 6006 |
| `pnpm storybook:old` | Legacy components and existing Studio views on port 6007 |
| `pnpm --filter storybook-app storybook:clean` | Delete the Storybook optimizer cache |
| `pnpm --filter storybook-app storybook:kill` | Stop Storybook on port 6006 |
| `pnpm dev` | Workspace development tasks through Turbo |
| `pnpm build` | Build every workspace package and app |
| `pnpm --filter my-dev-studio start` | Start the built Next.js app |
| `pnpm check:quick` | Combined Biome, complexity and exports |
| `pnpm verify:affected` | Quick checks, root and affected types, affected tests |
| `pnpm check` | All required static checks |
| `pnpm check:ci` | Static checks and vulnerability audit |
| `pnpm check:strict` | Biome warnings treated as errors and Markdown lint |
| `pnpm verify` | Full verification, starting from the first step |
| `pnpm verify:full` | Full verification and maintenance audits |
| `pnpm audit:quality` | Package lint, duplicates and dependency hygiene |
| `pnpm build:affected` | Production builds selected by Turbo |
| `pnpm build:storybook` | Static Storybook build |
| `pnpm check:exports` | Confirm package.json export targets exist |
| `pnpm typecheck` / `pnpm check:types` | Root TypeScript check and package type checks |
| `pnpm --filter my-dev-studio typecheck` | App TypeScript check only |
| `pnpm lint` | Biome lint |
| `pnpm check:lint` | Biome combined check |
| `pnpm lint:fix` | Write safe lint fixes |
| `pnpm format` | Write formatting |
| `pnpm check:format` | Check formatting without writing |
| `pnpm assist` / `pnpm check:assist` | Biome import assistance |
| `pnpm check:complexity` | Complexity checks; warnings fail |
| `pnpm test:unit` | Non-Storybook unit tests in one Vitest run |
| `pnpm exec vitest run --project <workspace-name> <file>` | One test file |
| `pnpm test` | Workspace tests through Turbo |
| `pnpm test:watch` | Vitest watch |
| `pnpm test:coverage` | Vitest coverage |
| `pnpm test:e2e` | Playwright |
| `pnpm test:e2e:report` | Playwright report |
| `pnpm create-package` / `pnpm create-component` | Existing Turbo generators |
| `pnpm cv:generate` | CV generator; read `turbo/generators` before using it |
| `pnpm clean` | Package cleanup; read the script before deleting output |

For database status, migrations and full startup use the [database helpers](../../../../README.md#local-database-commands). See [Mezatonline verification](../../../../apps/mezatonline/docs/testing.md) for local database and browser prerequisites.

The root `pnpm start` currently filters the removed `web` package. Use `pnpm --filter my-dev-studio start` until the root script is corrected. Inspect each package.json for its own `build`, `typecheck`, and lint scripts. Do not run fix or clean commands when the task is verification only. Do not commit generated PDFs, reports, or browser captures unless they are the deliverable.
