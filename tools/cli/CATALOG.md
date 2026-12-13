<!-- Generated from tools/cli/catalog/templates/package.md.hbs, package.json, the pnpm-workspace.yaml catalog, and declared public exports. Run pnpm generate:catalogs. -->

# @shared/cli catalog

> **AI lookup guide:** From the repository root, run `pnpm --silent lookup catalog "cli" --package @shared/cli --limit 2` to read relevant excerpts. Verify an exact export with `pnpm --silent lookup symbol '<ExportName>' --package @shared/cli`. Follow `hasMore` with `--cursor`; use `--max-tokens` to control output size. Excerpts support discovery; read required instructions and source contracts. See the [AI quick start](../../.agents/README.md) and [full CLI usage](../../tools/cli/README.md#token-bounded-repository-lookup).

## Generated package reference

| Import                   | Source / condition       | Declared symbols                                                                                                                                                                                                                                                                                   |
| ------------------------ | ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@shared/cli/generators` | `./generators/config.ts` | `default`                                                                                                                                                                                                                                                                                          |
| `@shared/cli/lookup`     | `./lookup/index.ts`      | `countLookupTokens`, `findSymbol`, `getArtifactSection`, `makeLookupCommands`, `searchCapabilities`, `searchCatalog`, `searchDesign`, `searchDocs`, `searchLedgers`, `searchSkills`, `type CatalogAudience`, `type LookupOptions`, `type LookupOutput`, `type LookupRecord`, `type LookupResponse` |
| `@shared/cli/storybook`  | `./storybook/index.ts`   | `makeRewriteTitlesCommand`                                                                                                                                                                                                                                                                         |

Symbol names are read statically from TypeScript declarations without executing their implementation modules. Wildcard package paths, external star re-exports and non-code assets are not expanded into symbol claims. Verify source contracts before importing.

| Script             | Command                                               |
| ------------------ | ----------------------------------------------------- |
| `test`             | `vitest run`                                          |
| `test:lookup`      | `vitest run --config lookup/vitest.config.ts`         |
| `test:watch`       | `cd ../.. && vitest --watch --project unit tools/cli` |
| `typecheck`        | `tsc --noEmit`                                        |
| `typecheck:lookup` | `tsc --project lookup/tsconfig.json --noEmit`         |

| Dependency                  | Declared version | Kind            |
| --------------------------- | ---------------- | --------------- |
| `@shared/assistant`         | `workspace:*`    | dependencies    |
| `@shared/config`            | `workspace:*`    | dependencies    |
| `@shared/lib`               | `workspace:*`    | dependencies    |
| `@shared/types`             | `workspace:*`    | dependencies    |
| `@shared/ui`                | `workspace:*`    | dependencies    |
| `@babel/parser`             | `^8.1.5`         | devDependencies |
| `@shared/typescript-config` | `workspace:*`    | devDependencies |
| `@shared/ui_old`            | `workspace:*`    | devDependencies |
| `@turbo/gen`                | `2.11.13`        | devDependencies |
| `commander`                 | `^15.1.0`        | devDependencies |
| `glob`                      | `^15.0.0`        | devDependencies |
| `js-tiktoken`               | `1.0.21`         | devDependencies |
| `js-yaml`                   | `^5.5.0`         | devDependencies |
| `remark-gfm`                | `4.0.1`          | devDependencies |
| `remark-parse`              | `11.0.0`         | devDependencies |
| `typescript`                | `7.0.2`          | devDependencies |
| `unified`                   | `11.0.5`         | devDependencies |
| `vitest`                    | `5.1.1`          | devDependencies |
| `yaml`                      | `^2.9.1`         | devDependencies |
