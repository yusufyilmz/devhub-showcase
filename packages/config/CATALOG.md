<!-- Generated from the catalog template, package manifest and declared public exports. Edit the sources and regenerate this catalog. -->

# Config catalog

> **AI lookup guide:** From the repository root, run `pnpm --silent cli:lookup "config" --package @shared/config --limit 2` to read relevant excerpts. Verify an exact export with `pnpm --silent cli:lookup '<ExportName>' --package @shared/config`. Pass a result ID to the same command for details. Follow `hasMore` with `--cursor` and control output with `--max-tokens`. Check instructions and source contracts. See the [AI quick start](../../.agents/README.md). See [full CLI usage](../../tools/dev-tools/README.md#token-bounded-repository-lookup).

`@shared/config` contains app URLs, page and companion copy, and portfolio templates. Shared document contracts and their validation rules are in [`@shared/types`](../types/CATALOG.md).

## Generated package reference

| Import                      | Source / condition         | Declared symbols                                                                                                                                                                                                                        |
| --------------------------- | -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@shared/config`            | `./src/index.ts`           | `BASE_URLS`, `CHATSIZE`, `applyPortfolioTemplate`, `dataStyle`, `effects`, `environment`, `fitnessCompanionFeatures`, `portfolioTemplates`, `portfolioVisitorFeatures`, `site`, `studioCompanionFeatures`, `style`, `type Urls`, `urls` |
| `@shared/config/copy`       | `./src/copy/index.ts`      | `fitnessCompanionFeatures`, `portfolioVisitorFeatures`, `studioCompanionFeatures`                                                                                                                                                       |
| `@shared/config/portfolios` | `./src/portfolio/index.ts` | `applyPortfolioTemplate`, `portfolioTemplates`                                                                                                                                                                                          |
| `@shared/config/urls`       | `./src/urls/index.ts`      | `BASE_URLS`, `type Urls`, `urls`                                                                                                                                                                                                        |
| `@shared/config/variables`  | `./src/variables/index.ts` | `environment`, `site`                                                                                                                                                                                                                   |

Symbol names are read statically from TypeScript declarations without executing their implementation modules. Wildcard package paths, external star re-exports and non-code assets are not expanded into symbol claims. Verify source contracts before importing.

| Script         | Command                                                                   |
| -------------- | ------------------------------------------------------------------------- |
| `build`        | `tsdown`                                                                  |
| `clean`        | `node -e "require('node:fs').rmSync('dist',{recursive:true,force:true})"` |
| `format`       | `biome format --write .`                                                  |
| `format:check` | `biome format .`                                                          |
| `lint`         | `biome lint .`                                                            |
| `lint:check`   | `biome lint .`                                                            |
| `lint:fix`     | `biome lint --write .`                                                    |
| `test`         | `vitest run`                                                              |
| `typecheck`    | `tsc --noEmit`                                                            |
| `types:check`  | `pnpm typecheck`                                                          |

| Dependency                  | Declared version | Kind            |
| --------------------------- | ---------------- | --------------- |
| `@shared/env`               | `workspace:*`    | devDependencies |
| `@shared/types`             | `workspace:*`    | devDependencies |
| `@shared/typescript-config` | `workspace:*`    | devDependencies |
| `@shared/utils`             | `workspace:*`    | devDependencies |
| `typescript`                | `7.0.2`          | devDependencies |
| `vitest`                    | `5.1.2`          | devDependencies |
