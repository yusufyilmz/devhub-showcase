<!-- Generated catalog. Edit catalog.guide.md and regenerate. -->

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

The table below is generated from the CLI registry. Use the help command in each row for arguments, options, defaults and nested commands.

| Command | Purpose | Options |
| --- | --- | --- |
| `devtools agents` | Generate the repository agent guide | `devtools agents --help` |
| `devtools catalogs` | Generate package catalogs | `devtools catalogs --help` |
| `devtools check` | Check staged changes | `devtools check --help` |
| `devtools check-accessibility` | Check source files with Biome accessibility rules | `devtools check-accessibility --help` |
| `devtools check-agents` | Check that AGENTS.md is up to date | `devtools check-agents --help` |
| `devtools check-boundaries` | Check workspace imports and package boundaries | `devtools check-boundaries --help` |
| `devtools check-build` | Build all workspaces | `devtools check-build --help` |
| `devtools check-catalogs` | Check that package catalogs are up to date | `devtools check-catalogs --help` |
| `devtools check-circular` | Find circular imports | `devtools check-circular --help` |
| `devtools check-complexity` | Find functions that are too complex | `devtools check-complexity --help` |
| `devtools check-conventions` | Check source naming, imports and test support conventions | `devtools check-conventions --help` |
| `devtools check-coverage` | Run unit tests with coverage | `devtools check-coverage --help` |
| `devtools check-depcheck` | Find missing and unused dependencies | `devtools check-depcheck --help` |
| `devtools check-design` | Check that DESIGN.md values match the CSS | `devtools check-design --help` |
| `devtools check-docs` | Check agent guides and Markdown style | `devtools check-docs --help` |
| `devtools check-duplicates` | Find duplicated code | `devtools check-duplicates --help` |
| `devtools check-env` | Compare environment settings with their examples | `devtools check-env --help` |
| `devtools check-exports` | Check package exports and public paths | `devtools check-exports --help` |
| `devtools check-i18n` | Run translation checks | `devtools check-i18n --help` |
| `devtools check-imports` | Check import rules and missing CSS files | `devtools check-imports --help` |
| `devtools check-licenses` | Find dependencies with uncommon licenses | `devtools check-licenses --help` |
| `devtools check-links` | Find broken Markdown links | `devtools check-links --help` |
| `devtools check-lint` | Run the linter | `devtools check-lint --help` |
| `devtools check-outdated` | List outdated production dependencies | `devtools check-outdated --help` |
| `devtools check-secrets` | Scan staged changes for secrets | `devtools check-secrets --help` |
| `devtools check-security` | Find dependencies with known vulnerabilities | `devtools check-security --help` |
| `devtools check-size` | Check source file and client bundle sizes | `devtools check-size --help` |
| `devtools check-skills` | Check skill metadata, resources and links | `devtools check-skills --help` |
| `devtools check-todos` | List TODO and FIXME comments | `devtools check-todos --help` |
| `devtools check-types` | Typecheck the root and all workspaces | `devtools check-types --help` |
| `devtools check-ui-effects` | Compare UI effects with the saved Figma data | `devtools check-ui-effects --help` |
| `devtools check-unit` | Run the workspace test suites | `devtools check-unit --help` |
| `devtools check-unused` | Find unused code, files, dependencies, docs and CSS | `devtools check-unused --help` |
| `devtools checks` | List and run the host's check scripts | `devtools checks --help` |
| `devtools ci` | Create Playwright summaries and visual reports | `devtools ci --help` |
| `devtools clean` | Remove build output, test artifacts or caches | `devtools clean --help` |
| `devtools design` | Fill DESIGN.md values from the project CSS | `devtools design --help` |
| `devtools figma` | Compare releases and manage Code Connect | `devtools figma --help` |
| `devtools figma-diff` | Alias for figma diff | `devtools figma-diff --help` |
| `devtools health` | Collect maintenance reports | `devtools health --help` |
| `devtools help` | Show the options of a command | `devtools help --help` |
| `devtools kebab-folders` | Rename folders and update references | `devtools kebab-folders --help` |
| `devtools lookup` | Search repository symbols and guides | `devtools lookup --help` |
| `devtools pr` | Prepare, commit and push changes | `devtools pr --help` |
| `devtools precommit` | Run package.json scripts before a commit | `devtools precommit --help` |
| `devtools prepush` | Run package.json scripts before a push | `devtools prepush --help` |
| `devtools skills` | Create, validate and link repository skills | `devtools skills --help` |
| `devtools storybook` | Manage Storybook titles | `devtools storybook --help` |
| `devtools sync-ui-models` | Sync files listed in repo-cli.json | `devtools sync-ui-models --help` |
| `devtools typegen` | Generate types from local Supabase with Biome | `devtools typegen --help` |
| `devtools verify` | Check, typecheck and test affected code (--full for all) | `devtools verify --help` |

## MyStudio-only commands

These commands are registered only in the MyStudio workspace: `devtools publish`, `devtools setup`, and `devtools verify:changeset`. Use `--help` on each for details.

## Maintaining this catalog

Edit this guide for authored guidance and `cli/register.ts` for command registration. Do not edit the generated table.

```sh
pnpm exec devtools catalogs --package @mystudio/devtools
pnpm exec devtools catalogs --package @mystudio/devtools --check
```
