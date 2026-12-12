<!-- Generated from tools/cli/catalog/templates/package.md.hbs, package.json, the pnpm-workspace.yaml catalog, and declared public exports. Run pnpm generate:catalogs. -->

# mezatonline catalog

> **AI lookup guide:** From the repository root, run `pnpm --silent lookup catalog "mezatonline" --package mezatonline --limit 2` to read relevant excerpts. Verify an exact export with `pnpm --silent lookup symbol '<ExportName>' --package mezatonline`. Follow `hasMore` with `--cursor`; use `--max-tokens` to control output size. Excerpts support discovery; read required instructions and source contracts. See the [AI quick start](../../.agents/README.md) and [full CLI usage](../../tools/cli/README.md#token-bounded-repository-lookup).

## Generated package reference

No public package export map or main entry is declared.

| Script                | Command                                                                                                                  |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `build`               | `next build --turbopack`                                                                                                 |
| `dev`                 | `next dev --hostname 127.0.0.1 --port 3100`                                                                              |
| `lint`                | `biome check --reporter=concise .`                                                                                       |
| `lint:fix`            | `biome check --write --reporter=concise .`                                                                               |
| `start`               | `next start --hostname 127.0.0.1 --port 3100`                                                                            |
| `supabase:migrate`    | `supabase migration up --local`                                                                                          |
| `supabase:start`      | `supabase start --exclude studio,imgproxy`                                                                               |
| `supabase:start:full` | `supabase start`                                                                                                         |
| `supabase:status`     | `supabase status`                                                                                                        |
| `supabase:stop`       | `supabase stop`                                                                                                          |
| `test`                | `vitest run --project unit`                                                                                              |
| `test:coverage`       | `vitest run --project unit --coverage`                                                                                   |
| `test:db`             | `pnpm exec vitest run --project db`                                                                                      |
| `test:e2e`            | `playwright test --project=e2e --output=test-results/e2e`                                                                |
| `test:unit`           | `pnpm exec vitest run --project unit`                                                                                    |
| `test:visual`         | `playwright test --no-deps --project='mobile-*' --project='tablet-*' --project='desktop-*' --output=test-results/visual` |
| `typecheck`           | `next typegen && tsc --noEmit`                                                                                           |

| Dependency                  | Declared version | Kind            |
| --------------------------- | ---------------- | --------------- |
| `@mezatonline/i18n`         | `workspace:*`    | dependencies    |
| `@shared/auth`              | `workspace:*`    | dependencies    |
| `@shared/env`               | `workspace:*`    | dependencies    |
| `@shared/mezatonline-lib`   | `workspace:*`    | dependencies    |
| `@shared/runtime`           | `workspace:*`    | dependencies    |
| `@shared/ui`                | `workspace:*`    | dependencies    |
| `@shared/ui_old`            | `workspace:*`    | dependencies    |
| `@shared/utils`             | `workspace:*`    | dependencies    |
| `@supabase/supabase-js`     | `2.119.2`        | dependencies    |
| `class-variance-authority`  | `^0.7.1`         | dependencies    |
| `cn`                        | `^0.5.2`         | dependencies    |
| `embla-carousel-react`      | `^8.6.0`         | dependencies    |
| `framer-motion`             | `^14.14.0`       | dependencies    |
| `lucide-react`              | `1.87.0`         | dependencies    |
| `next`                      | `16.4.6`         | dependencies    |
| `next-themes`               | `^0.4.6`         | dependencies    |
| `radix-ui`                  | `^1.8.1`         | dependencies    |
| `react`                     | `19.3.1`         | dependencies    |
| `react-dom`                 | `19.3.1`         | dependencies    |
| `tw-animate-css`            | `^1.4.0`         | dependencies    |
| `zustand`                   | `5.1.0`          | dependencies    |
| `@biomejs/biome`            | `2.6.8`          | devDependencies |
| `@playwright/test`          | `1.65.1`         | devDependencies |
| `@shared/typescript-config` | `workspace:*`    | devDependencies |
| `@tailwindcss/postcss`      | `4.3.5`          | devDependencies |
| `@testing-library/dom`      | `10.4.2`         | devDependencies |
| `@testing-library/react`    | `16.3.3`         | devDependencies |
| `@types/jsdom`              | `30.0.0`         | devDependencies |
| `@types/node`               | `26.6.6`         | devDependencies |
| `@types/react`              | `19.3.0`         | devDependencies |
| `@types/react-dom`          | `19.3.0`         | devDependencies |
| `@vitest/coverage-v8`       | `5.1.1`          | devDependencies |
| `jsdom`                     | `31.0.1`         | devDependencies |
| `postcss`                   | `8.5.34`         | devDependencies |
| `postgres`                  | `4.2.0`          | devDependencies |
| `tailwindcss`               | `4.3.5`          | devDependencies |
| `typescript`                | `7.0.2`          | devDependencies |
| `vitest`                    | `5.1.1`          | devDependencies |
