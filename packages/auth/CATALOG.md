<!-- Generated from the catalog template, package manifest and declared public exports. Edit the sources and regenerate this catalog. -->

# Auth catalog

> **AI lookup guide:** From the repository root, run `pnpm --silent cli:lookup "session" --package @shared/auth --limit 2` to read relevant excerpts. Verify an exact export with `pnpm --silent cli:lookup '<ExportName>' --package @shared/auth`. Pass a result ID to the same command for details. Follow `hasMore` with `--cursor` and control output with `--max-tokens`. Check instructions and source contracts. See the [AI quick start](../../.agents/README.md). See [full CLI usage](../../tools/dev-tools/README.md#token-bounded-repository-lookup).

Session helpers and Google sign-in for `@shared/auth`. Import a specific entry point. Do not treat a client-supplied id as authority.

| Export | Path | Use |
| --- | --- | --- |
| `@shared/auth` | `src/index.ts` | `requireConfirmedUser`, `AuthAccessError`, `sameOrigin` |
| `@shared/auth/handlers` | `src/handlers.ts` | `createAuthHandlers` for Google and password sign-in |
| `@shared/auth/client` | `src/client.ts` | Browser `createClient` |
| `@shared/auth/server` | `src/server.ts` | Server `createClient` |
| `@shared/auth/middleware` | `src/middleware.ts` | `updateSession` for middleware |
| `@shared/auth/config` | `src/config.ts` | Public Supabase URL and key |
| `@shared/auth/google-consent` | `src/google-consent.ts` | One-time Google profile consent |
| `@shared/auth/google-provider` | `src/google-profile-scopes.ts` | Profile categories and People API scopes |

## Generated package reference

| Import           | Source / condition | Declared symbols                                                           |
| ---------------- | ------------------ | -------------------------------------------------------------------------- |
| `@shared/auth`   | `./src/index.ts`   | `AuthAccessError`, `requireConfirmedUser`, `sameOrigin`, `type AuthClient` |
| `@shared/auth/*` | `./src/*/index.ts` | —                                                                          |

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
| `@shared/env`               | `workspace:*`    | dependencies    |
| `@supabase/ssr`             | `0.12.7`         | dependencies    |
| `@supabase/supabase-js`     | `2.120.0`        | dependencies    |
| `next`                      | `16.5.1`         | dependencies    |
| `react`                     | `19.3.1`         | dependencies    |
| `react-dom`                 | `19.3.1`         | dependencies    |
| `zod`                       | `4.6.7`          | dependencies    |
| `@shared/typescript-config` | `workspace:*`    | devDependencies |
| `@types/node`               | `26.6.12`        | devDependencies |
| `@types/react`              | `19.3.3`         | devDependencies |
| `@types/react-dom`          | `19.3.0`         | devDependencies |
| `typescript`                | `7.0.2`          | devDependencies |
| `vitest`                    | `5.1.2`          | devDependencies |
