<!-- Edit this file freely, except inside BEGIN/END blocks: pnpm generate:catalogs rewrites those. -->

# @mystudio/devtools catalog

<!-- BEGIN:catalog-lookup -->
Search by exact export name or keyword from the repository root.

```sh
pnpm --silent lookup "lookupRepository" --package @mystudio/devtools --limit 2
```

Pass a result ID as the next query for details. See [lookup options](../../public-packages/devtools/README.md#token-bounded-repository-lookup).

See [package.json](package.json) for exports, scripts and dependencies.
<!-- END:catalog-lookup -->

Use the [shared presets](README.md#shared-presets) for TypeScript, Biome, tsdown and repository checks. Install the optional `tsdown` peer when importing `@mystudio/devtools/tsdown`.

Run `pnpm exec devtools --help` to list the installed checks. See [check categories](README.md#checks-and-verification) for filters, Turbo groups and examples.

## Command reference

<!-- BEGIN:catalog-commands -->

| Command | Purpose | Options |
| --- | --- | --- |
| `devtools check` | Check staged changes by default, or run one named check | `devtools check --help` |
| `devtools check accessibility` | Check source files with Biome accessibility rules | `devtools check accessibility --help` |
| `devtools check agents` | Check that AGENTS.md is up to date | `devtools check agents --help` |
| `devtools check boundaries` | Check workspace imports and package boundaries | `devtools check boundaries --help` |
| `devtools check build` | Build all workspaces | `devtools check build --help` |
| `devtools check catalogs` | Check that package catalogs are up to date | `devtools check catalogs --help` |
| `devtools check circular` | Find circular imports | `devtools check circular --help` |
| `devtools check complexity` | Find functions that are too complex | `devtools check complexity --help` |
| `devtools check conventions` | Check source naming, imports and test support conventions | `devtools check conventions --help` |
| `devtools check coverage` | Run unit tests with coverage | `devtools check coverage --help` |
| `devtools check depcheck` | Find missing and unused dependencies | `devtools check depcheck --help` |
| `devtools check design` | Check that DESIGN.md values match the CSS | `devtools check design --help` |
| `devtools check docs` | Check agent guides and Markdown style | `devtools check docs --help` |
| `devtools check duplicates` | Find duplicated code | `devtools check duplicates --help` |
| `devtools check env` | Compare environment settings with their examples | `devtools check env --help` |
| `devtools check exports` | Check package exports and public paths | `devtools check exports --help` |
| `devtools check health` | Collect maintenance reports | `devtools check health --help` |
| `devtools check i18n` | Run translation checks | `devtools check i18n --help` |
| `devtools check imports` | Check import rules and missing CSS files | `devtools check imports --help` |
| `devtools check kebab-folders` | Rename folders and update references | `devtools check kebab-folders --help` |
| `devtools check licenses` | Find dependencies with uncommon licenses | `devtools check licenses --help` |
| `devtools check links` | Find broken Markdown links | `devtools check links --help` |
| `devtools check lint` | Run the linter | `devtools check lint --help` |
| `devtools check outdated` | List outdated production dependencies | `devtools check outdated --help` |
| `devtools check scripts` | List and run the host check scripts | `devtools check scripts --help` |
| `devtools check secrets` | Scan staged changes for secrets | `devtools check secrets --help` |
| `devtools check security` | Find dependencies with known vulnerabilities | `devtools check security --help` |
| `devtools check size` | Check source file and client bundle sizes | `devtools check size --help` |
| `devtools check skills` | Check skill metadata, resources and links | `devtools check skills --help` |
| `devtools check todos` | List TODO and FIXME comments | `devtools check todos --help` |
| `devtools check types` | Typecheck the root and all workspaces | `devtools check types --help` |
| `devtools check ui-effects` | Compare UI effects with the saved Figma data | `devtools check ui-effects --help` |
| `devtools check unit` | Run the workspace test suites | `devtools check unit --help` |
| `devtools check unused` | Find unused code, files, dependencies, docs and CSS | `devtools check unused --help` |
| `devtools check verify` | Check, typecheck and test affected code | `devtools check verify --help` |
| `devtools ci` | Create Playwright summaries and visual reports | `devtools ci --help` |
| `devtools clean` | Remove build output, test artifacts or caches | `devtools clean --help` |
| `devtools figma` | Compare releases, manage Code Connect and sync UI models | `devtools figma --help` |
| `devtools figma sync-ui-models` | Sync files listed in repo-cli.json | `devtools figma sync-ui-models --help` |
| `devtools generate` | Generate catalogs, exports, types, agent guides and DESIGN.md values | `devtools generate --help` |
| `devtools generate agents` | Generate the repository agent guide | `devtools generate agents --help` |
| `devtools generate catalog` | Generate package catalogs | `devtools generate catalog --help` |
| `devtools generate design` | Fill DESIGN.md values from the project CSS | `devtools generate design --help` |
| `devtools generate exports` | Fill package exports from source folders | `devtools generate exports --help` |
| `devtools generate types` | Generate types from local Supabase with Biome | `devtools generate types --help` |
| `devtools help` | Show the options of a command | `devtools help --help` |
| `devtools lookup` | Search repository symbols and guides | `devtools lookup --help` |
| `devtools pr` | Prepare, commit and push changes | `devtools pr --help` |
| `devtools pr precommit` | Run package.json scripts before a commit | `devtools pr precommit --help` |
| `devtools pr prepush` | Run package.json scripts before a push | `devtools pr prepush --help` |
| `devtools publish` | Publish local Changesets releases or check npm archives | `devtools publish --help` |
| `devtools setup` | Prepare the Studio workspace | `devtools setup --help` |
| `devtools skills` | Install, create, validate and link repository skills | `devtools skills --help` |
| `devtools storybook` | Manage Storybook titles | `devtools storybook --help` |
| `devtools testing` | Convert mocks to import paths | `devtools testing --help` |
| `devtools verify:changeset` | Check that changesets cover each changed public package | `devtools verify:changeset --help` |

<!-- END:catalog-commands -->

## MyStudio-only commands

These commands are registered only in the MyStudio workspace: `devtools publish`, `devtools setup`, and `devtools verify:changeset`. Use `--help` on each for details.

## Maintaining this catalog

Edit this file outside the BEGIN/END blocks, and `cli/register.ts` for command registration.

```sh
pnpm exec devtools generate catalog --package @mystudio/devtools
pnpm exec devtools generate catalog --package @mystudio/devtools --check
```

<!-- BEGIN:catalog-exports -->

## Exports

| Name                     | Description                                                                                | Import                             | Also exports                                                                                                                                                                                                                                                                                                                | Source                                        |
| ------------------------ | ------------------------------------------------------------------------------------------ | ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| addPresentationOptions   |                                                                                            | `@mystudio/devtools/logger`        | `cliLog`, `colorizeDetail`, `colorizeDiffLine`, `createCliLogger`, `createConsoleUI`, `formatCheckConsole`, `logDebug`, `logError`, `logInfo`, `logLine`, `logStep`, `logSuccess`, `logWarn`, `normalizeFindings`, `publicCheckReport`, `resetCliLogOnce`, `safeStringify`, `stringifyOutput`, `supportsColor`, `writeJson` | [Entry](shared/logger/index.ts)               |
| code                     |                                                                                            | `@mystudio/devtools/catalog-table` | `table`                                                                                                                                                                                                                                                                                                                     | [Entry](generators/catalog/table.ts)          |
| countLookupTokens        |                                                                                            | `@mystudio/devtools/lookup`        | `findSymbol`, `getArtifactSection`, `lookupRepository`, `makeLookupCommand`, `searchCapabilities`, `searchCatalog`, `searchDesign`, `searchDocs`, `searchLedgers`, `searchSkills`                                                                                                                                           | [Entry](lookup/index.ts)                      |
| default                  |                                                                                            | `@mystudio/devtools/generators`    |                                                                                                                                                                                                                                                                                                                             | [Entry](generators/config.ts)                 |
| defineLibraryConfig      | Shared defaults for workspace libraries. Bundled libraries keep the single-entry defaults. | `@mystudio/devtools/tsdown`        |                                                                                                                                                                                                                                                                                                                             | [Entry](compile/tsdown/library.ts)            |
| generatePlaywrightConfig |                                                                                            | `@mystudio/devtools/playwright`    |                                                                                                                                                                                                                                                                                                                             | [Entry](testing/support/playwright-config.ts) |
| makeRewriteTitlesCommand | `storybook:rewrite-titles` — Synchronize CSF story and MDX titles from filesystem paths    | `@mystudio/devtools/storybook`     | `pathToMetaTitle`, `rewriteStoryTitle`, `runRewriteMdTitles`                                                                                                                                                                                                                                                                | [Entry](storybook/index.ts)                   |
| repoRoot                 |                                                                                            | `@mystudio/devtools/repository`    | `repositoryRoot`, `workspacePackageDirs`, `workspacePatterns`                                                                                                                                                                                                                                                               | [Entry](shared/repository/repository.ts)      |
| runCatalogCli            |                                                                                            | `@mystudio/devtools/catalog`       |                                                                                                                                                                                                                                                                                                                             | [Entry](generators/catalog/cli.ts)            |

<!-- END:catalog-exports -->
