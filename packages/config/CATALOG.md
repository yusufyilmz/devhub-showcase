<!-- Generated from tools/cli/catalog/templates/package.md.hbs, package.json, the pnpm-workspace.yaml catalog, and declared public exports. Run pnpm generate:catalogs. -->

# Config catalog

> **AI lookup guide:** From the repository root, run `pnpm --silent lookup catalog "config" --package @shared/config --limit 2` to read relevant excerpts. Verify an exact export with `pnpm --silent lookup symbol '<ExportName>' --package @shared/config`. Follow `hasMore` with `--cursor`; use `--max-tokens` to control output size. Excerpts support discovery; read required instructions and source contracts. See the [AI quick start](../../.agents/README.md) and [full CLI usage](../../tools/cli/README.md#token-bounded-repository-lookup).

`@shared/config` contains app URL and storage settings, page and companion copy, portfolio templates, and profile branding. Shared document contracts and their validation rules are in [`@shared/types`](../types/CATALOG.md).

## Generated package reference

| Import                      | Source / condition         | Declared symbols                                                                                                                                                                                                                                                                                                                 |
| --------------------------- | -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@shared/config`            | `./src/index.ts`           | `BASE_URLS`, `CHATSIZE`, `applyPortfolioTemplate`, `dataStyle`, `effects`, `environment`, `fitnessCompanionFeatures`, `getNameInitials`, `portfolioTemplates`, `portfolioVisitorFeatures`, `site`, `storage`, `studioCompanionFeatures`, `style`, `type Storage`, `type Urls`, `urls`                                            |
| `@shared/config/copy`       | `./src/copy/index.ts`      | `fitnessCompanionFeatures`, `portfolioVisitorFeatures`, `studioCompanionFeatures`                                                                                                                                                                                                                                                |
| `@shared/config/portfolios` | `./src/portfolio/index.ts` | `applyPortfolioTemplate`, `portfolioTemplates`                                                                                                                                                                                                                                                                                   |
| `@shared/config/profile`    | `./src/profile/index.ts`   | `getNameInitials`                                                                                                                                                                                                                                                                                                                |
| `@shared/config/storage`    | `./src/storage/index.ts`   | `storage`, `type Storage`                                                                                                                                                                                                                                                                                                        |
| `@shared/config/theme`      | `./src/theme/index.ts`     | `appearanceOptions`, `effectGroups`, `effectIntensities`, `effectOptions`, `interfaceThemePresets`, `isAppearanceKey`, `isAppearanceValue`, `themeOptions`, `type AppearanceKey`, `type AppearanceMode`, `type AppearanceValue`, `type AppearanceValues`, `type EffectIntensity`, `type EffectPreference`, `type EffectVariable` |
| `@shared/config/urls`       | `./src/urls/index.ts`      | `BASE_URLS`, `type Urls`, `urls`                                                                                                                                                                                                                                                                                                 |
| `@shared/config/variables`  | `./src/variables/index.ts` | `environment`, `site`                                                                                                                                                                                                                                                                                                            |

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
| `@shared/tsdown-config`     | `workspace:*`    | devDependencies |
| `@shared/types`             | `workspace:*`    | devDependencies |
| `@shared/typescript-config` | `workspace:*`    | devDependencies |
| `@shared/utils`             | `workspace:*`    | devDependencies |
| `typescript`                | `7.0.2`          | devDependencies |
| `vitest`                    | `5.1.2`          | devDependencies |
