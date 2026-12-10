<!-- Generated from tools/cli/catalog/templates/package.md.hbs, package.json, the pnpm-workspace.yaml catalog, and declared public exports. Run pnpm generate:catalogs. -->

# @shared/ui-v2 catalog

> **AI lookup guide:** From the repository root, run `pnpm --silent lookup catalog "ui-v2" --package @shared/ui-v2 --limit 2` to read relevant excerpts. Verify an exact export with `pnpm --silent lookup symbol '<ExportName>' --package @shared/ui-v2`. Follow `hasMore` with `--cursor`; use `--max-tokens` to control output size. Excerpts support discovery; read required instructions and source contracts. See the [AI quick start](../../.agents/README.md) and [full CLI usage](../../tools/cli/README.md#token-bounded-repository-lookup).

## Generated package reference

| Import                         | Source / condition                                                                | Declared symbols |
| ------------------------------ | --------------------------------------------------------------------------------- | ---------------- |
| `@shared/ui-v2/foundation.css` | `default: ./src/styles/foundation.css`, `types: ./src/styles/foundation.css.d.ts` | —                |

Symbol names are read statically from TypeScript declarations without executing their implementation modules. Wildcard package paths, external star re-exports and non-code assets are not expanded into symbol claims. Verify source contracts before importing.

| Script | Command      |
| ------ | ------------ |
| `test` | `vitest run` |

| Dependency          | Declared version | Kind            |
| ------------------- | ---------------- | --------------- |
| `@shared/theme`     | `workspace:*`    | dependencies    |
| `@tailwindcss/node` | `4.3.5`          | devDependencies |
| `vitest`            | `5.1.1`          | devDependencies |
