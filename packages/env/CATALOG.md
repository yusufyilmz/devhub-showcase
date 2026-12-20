<!-- Generated from the catalog template, package manifest and declared public exports. Edit the sources and regenerate this catalog. -->

# @shared/env catalog

> **AI lookup guide:** From the repository root, run `pnpm --silent lookup "env" --package @shared/env --limit 2` to read relevant excerpts. Verify an exact export with `pnpm --silent lookup '<ExportName>' --package @shared/env`. Pass a result ID to the same command for details. Follow `hasMore` with `--cursor` and control output with `--max-tokens`. Check instructions and source contracts. See the [AI quick start](../../.agents/README.md). See [full CLI usage](../../tools/dev-tools/README.md#token-bounded-repository-lookup).

## Generated package reference

| Import        | Source / condition | Declared symbols      |
| ------------- | ------------------ | --------------------- |
| `@shared/env` | `./src/index.ts`   | `createAppEnv`, `env` |

Symbol names are read statically from TypeScript declarations without executing their implementation modules. Wildcard package paths, external star re-exports and non-code assets are not expanded into symbol claims. Verify source contracts before importing.

| Script      | Command                                       |
| ----------- | --------------------------------------------- |
| `depcheck`  | `dev-tools check-depcheck --workspace "$PWD"` |
| `test`      | `vitest run`                                  |
| `typecheck` | `tsc --noEmit`                                |

| Dependency                  | Declared version | Kind            |
| --------------------------- | ---------------- | --------------- |
| `@t3-oss/env-nextjs`        | `0.13.11`        | dependencies    |
| `zod`                       | `4.6.7`          | dependencies    |
| `@shared/typescript-config` | `workspace:*`    | devDependencies |
| `@types/node`               | `26.6.12`        | devDependencies |
| `typescript`                | `7.1.2`          | devDependencies |
| `vitest`                    | `5.1.2`          | devDependencies |
