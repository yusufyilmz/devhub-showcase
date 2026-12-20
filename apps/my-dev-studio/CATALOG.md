<!-- Generated from the catalog template, package manifest and declared public exports. Edit the sources and regenerate this catalog. -->

# my-dev-studio catalog

> **AI lookup guide:** From the repository root, run `pnpm --silent lookup "my-dev-studio" --package my-dev-studio --limit 2` to read relevant excerpts. Verify an exact export with `pnpm --silent lookup '<ExportName>' --package my-dev-studio`. Pass a result ID to the same command for details. Follow `hasMore` with `--cursor` and control output with `--max-tokens`. Check instructions and source contracts. See the [AI quick start](../../.agents/README.md). See [full CLI usage](../../tools/dev-tools/README.md#token-bounded-repository-lookup).

## Generated package reference

No public package export map or main entry is declared.

| Script                | Command                                                                                                                                                                                                                                                                |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `build`               | `next build`                                                                                                                                                                                                                                                           |
| `build:e2e`           | `node uitests/build-fixture-app.mjs`                                                                                                                                                                                                                                   |
| `demo:seed`           | `node --env-file-if-exists=.env.local scripts/seed-demo.mjs`                                                                                                                                                                                                           |
| `depcheck`            | `dev-tools check-depcheck --workspace "$PWD"`                                                                                                                                                                                                                          |
| `dev`                 | `next dev --port=3001`                                                                                                                                                                                                                                                 |
| `format`              | `biome format --write .`                                                                                                                                                                                                                                               |
| `format:check`        | `biome format .`                                                                                                                                                                                                                                                       |
| `kill`                | `node -e "const {execSync}=require('node:child_process'); let ids=''; try { ids=execSync('lsof -nP -tiTCP:3001 -sTCP:LISTEN',{encoding:'utf8'}).trim(); } catch {} for (const id of ids.split(/\s+/).filter(Boolean)) { try { process.kill(Number(id)); } catch {} }"` |
| `lint`                | `biome lint .`                                                                                                                                                                                                                                                         |
| `lint:check`          | `biome lint .`                                                                                                                                                                                                                                                         |
| `lint:fix`            | `biome lint --write .`                                                                                                                                                                                                                                                 |
| `start`               | `next start --port=3001`                                                                                                                                                                                                                                               |
| `supabase:migrate`    | `supabase migration up --local`                                                                                                                                                                                                                                        |
| `supabase:start`      | `supabase start --exclude studio,imgproxy`                                                                                                                                                                                                                             |
| `supabase:start:full` | `supabase start`                                                                                                                                                                                                                                                       |
| `supabase:status`     | `supabase status`                                                                                                                                                                                                                                                      |
| `supabase:stop`       | `supabase stop`                                                                                                                                                                                                                                                        |
| `test`                | `vitest run`                                                                                                                                                                                                                                                           |
| `test:e2e`            | `playwright test --project desktop-chromium --project mobile-chromium`                                                                                                                                                                                                 |
| `test:ui`             | `playwright test --project visual-desktop --project visual-mobile`                                                                                                                                                                                                     |
| `typecheck`           | `next typegen && tsc --noEmit`                                                                                                                                                                                                                                         |

| Dependency                            | Declared version | Kind            |
| ------------------------------------- | ---------------- | --------------- |
| `@fontsource-variable/noto-sans-thai` | `5.3.1`          | dependencies    |
| `@fontsource/sarabun`                 | `5.3.1`          | dependencies    |
| `@shared/assistant`                   | `workspace:*`    | dependencies    |
| `@shared/auth`                        | `workspace:*`    | dependencies    |
| `@shared/billing`                     | `workspace:*`    | dependencies    |
| `@shared/config`                      | `workspace:*`    | dependencies    |
| `@shared/env`                         | `workspace:*`    | dependencies    |
| `@shared/i18n`                        | `workspace:*`    | dependencies    |
| `@shared/lib`                         | `workspace:*`    | dependencies    |
| `@shared/notifications`               | `workspace:*`    | dependencies    |
| `@shared/pageforge`                   | `workspace:*`    | dependencies    |
| `@shared/runtime`                     | `workspace:*`    | dependencies    |
| `@shared/trello`                      | `workspace:*`    | dependencies    |
| `@shared/types`                       | `workspace:*`    | dependencies    |
| `@shared/ui`                          | `workspace:*`    | dependencies    |
| `@shared/utils`                       | `workspace:*`    | dependencies    |
| `@supabase/supabase-js`               | `2.120.0`        | dependencies    |
| `lucide-react`                        | `^1.94.0`        | dependencies    |
| `next`                                | `16.5.1`         | dependencies    |
| `react`                               | `19.3.1`         | dependencies    |
| `react-dom`                           | `19.3.1`         | dependencies    |
| `sharp`                               | `0.35.6`         | dependencies    |
| `zod`                                 | `4.6.7`          | dependencies    |
| `@electric-sql/pglite`                | `0.6.3`          | devDependencies |
| `@playwright/test`                    | `1.66.0`         | devDependencies |
| `@shared/test`                        | `workspace:*`    | devDependencies |
| `@shared/typescript-config`           | `workspace:*`    | devDependencies |
| `@storybook/react-vite`               | `^11.0.7`        | devDependencies |
| `@tailwindcss/postcss`                | `4.3.5`          | devDependencies |
| `@testing-library/react`              | `16.3.3`         | devDependencies |
| `@types/node`                         | `26.6.12`        | devDependencies |
| `@types/react`                        | `19.3.3`         | devDependencies |
| `@types/react-dom`                    | `19.3.0`         | devDependencies |
| `postcss`                             | `8.5.33`         | devDependencies |
| `storybook`                           | `^11.0.7`        | devDependencies |
| `typescript`                          | `7.1.2`          | devDependencies |
| `vitest`                              | `5.1.2`          | devDependencies |
