<!-- Generated from the catalog template, package manifest and declared public exports. Edit the sources and regenerate this catalog. -->

# @shared/test catalog

> **AI lookup guide:** From the repository root, run `pnpm --silent lookup "test" --package @shared/test --limit 2` to read relevant excerpts. Verify an exact export with `pnpm --silent lookup '<ExportName>' --package @shared/test`. Pass a result ID to the same command for details. Follow `hasMore` with `--cursor` and control output with `--max-tokens`. Check instructions and source contracts. See the [AI quick start](../../.agents/README.md). See [full CLI usage](../../tools/dev-tools/README.md#token-bounded-repository-lookup).

## Generated package reference

| Import                                    | Source / condition                | Declared symbols                                               |
| ----------------------------------------- | --------------------------------- | -------------------------------------------------------------- |
| `@shared/test/component-styles`           | `./support/component-styles.ts`   | `componentEntries`, `componentStyleFiles`, `findMissingStyles` |
| `@shared/test/fixtures/*`                 | `./fixtures/*`                    | —                                                              |
| `@shared/test/fixtures/cv-import-fixture` | `./fixtures/cv-import-fixture.ts` | `extractedCv`                                                  |
| `@shared/test/fixtures/page-profile`      | `./fixtures/page-profile.ts`      | `pageProfile`                                                  |
| `@shared/test/mocks/*`                    | `./mocks/*.ts`                    | —                                                              |
| `@shared/test/pglite-setup`               | `./support/pglite-setup.ts`       | —                                                              |
| `@shared/test/playwright`                 | `./support/playwright-config.ts`  | `generatePlaywrightConfig`                                     |
| `@shared/test/setup`                      | `./support/vitest-setup.ts`       | —                                                              |

Symbol names are read statically from TypeScript declarations without executing their implementation modules. Wildcard package paths, external star re-exports and non-code assets are not expanded into symbol claims. Verify source contracts before importing.

| Script     | Command                                       |
| ---------- | --------------------------------------------- |
| `depcheck` | `dev-tools check-depcheck --workspace "$PWD"` |

| Dependency                  | Declared version | Kind            |
| --------------------------- | ---------------- | --------------- |
| `@shared/types`             | `workspace:*`    | dependencies    |
| `@electric-sql/pglite`      | `0.6.3`          | devDependencies |
| `@playwright/test`          | `1.66.0`         | devDependencies |
| `@testing-library/jest-dom` | `8.0.0`          | devDependencies |
| `esbuild`                   | `0.28.2`         | devDependencies |
| `typescript`                | `7.1.2`          | devDependencies |
| `vitest`                    | `5.1.2`          | devDependencies |
