<!-- Generated from the catalog template, package manifest and declared public exports. Edit the sources and regenerate this catalog. -->

# @shared/dev-tools catalog

> **AI lookup guide:** From the repository root, run `pnpm --silent lookup "dev-tools" --package @shared/dev-tools --limit 2` to read relevant excerpts. Verify an exact export with `pnpm --silent lookup '<ExportName>' --package @shared/dev-tools`. Pass a result ID to the same command for details. Follow `hasMore` with `--cursor` and control output with `--max-tokens`. Check instructions and source contracts. See the [AI quick start](../../.agents/README.md). See [full CLI usage](../../tools/dev-tools/README.md#token-bounded-repository-lookup).

Run `pnpm exec dev-tools --help` to list the installed checks. See [check categories](README.md#checks-and-verification) for filters, Turbo groups and examples.

## Generated package reference

| Import                            | Source / condition         | Declared symbols                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| --------------------------------- | -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@shared/dev-tools/catalog`       | `./catalog/cli.ts`         | `runCatalogCli`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `@shared/dev-tools/catalog-table` | `./catalog/table.ts`       | `code`, `table`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `@shared/dev-tools/generators`    | `./generators/config.ts`   | `default`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `@shared/dev-tools/logger`        | `./shared/logger/index.ts` | `addPresentationOptions`, `cliLog`, `colorizeDetail`, `colorizeDiffLine`, `createCliLogger`, `createConsoleUI`, `formatCheckConsole`, `logDebug`, `logError`, `logInfo`, `logLine`, `logStep`, `logSuccess`, `logWarn`, `normalizeFindings`, `publicCheckReport`, `resetCliLogOnce`, `safeStringify`, `stringifyOutput`, `supportsColor`, `type CliColor`, `type CliColorKey`, `type CliLogLevel`, `type CliLogMethod`, `type CliLoggerConfig`, `type CliLoggerOptions`, `type CliStream`, `type PresentationOptions`, `type UiIssue`, `writeJson` |
| `@shared/dev-tools/lookup`        | `./lookup/index.ts`        | `countLookupTokens`, `findSymbol`, `getArtifactSection`, `lookupRepository`, `makeLookupCommand`, `searchCapabilities`, `searchCatalog`, `searchDesign`, `searchDocs`, `searchLedgers`, `searchSkills`, `type CatalogAudience`, `type LookupOptions`, `type LookupOutput`, `type LookupRecord`, `type LookupResponse`                                                                                                                                                                                                                              |
| `@shared/dev-tools/repository`    | `./shared/repository.ts`   | `repoRoot`, `repositoryRoot`, `workspacePackageDirs`, `workspacePatterns`                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `@shared/dev-tools/storybook`     | `./storybook/index.ts`     | `makeRewriteTitlesCommand`, `pathToMetaTitle`, `rewriteStoryTitle`, `runRewriteMdTitles`                                                                                                                                                                                                                                                                                                                                                                                                                                                           |

Symbol names are read statically from TypeScript declarations without executing their implementation modules. Wildcard package paths, external star re-exports and non-code assets are not expanded into symbol claims. Verify source contracts before importing.

| Script             | Command                                                     |
| ------------------ | ----------------------------------------------------------- |
| `depcheck`         | `dev-tools check-depcheck --workspace "$PWD"`               |
| `prepack`          | `node pack/pack-templates.ts && tsc -p tsconfig.build.json` |
| `test`             | `vitest run`                                                |
| `test:lookup`      | `vitest run --config lookup/vitest.config.ts`               |
| `test:watch`       | `vitest`                                                    |
| `typecheck`        | `tsc --noEmit`                                              |
| `typecheck:lookup` | `tsc --project lookup/tsconfig.json --noEmit`               |

| Dependency          | Declared version | Kind            |
| ------------------- | ---------------- | --------------- |
| `@babel/parser`     | `^8.1.9`         | dependencies    |
| `commander`         | `^15.1.0`        | dependencies    |
| `glob`              | `^15.0.8`        | dependencies    |
| `js-tiktoken`       | `1.0.21`         | dependencies    |
| `js-yaml`           | `^5.6.0`         | dependencies    |
| `remark-gfm`        | `4.0.1`          | dependencies    |
| `remark-parse`      | `11.0.0`         | dependencies    |
| `tsx`               | `4.23.15`        | dependencies    |
| `unified`           | `11.0.5`         | dependencies    |
| `yaml`              | `^2.9.1`         | dependencies    |
| `@tailwindcss/node` | `4.3.5`          | devDependencies |
| `@turbo/gen`        | `2.11.14`        | devDependencies |
| `@types/node`       | `26.6.12`        | devDependencies |
| `typescript`        | `7.1.2`          | devDependencies |
| `vitest`            | `5.1.2`          | devDependencies |
