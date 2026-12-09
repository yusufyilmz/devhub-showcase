# Mezatonline

Mezatonline is an English and Turkish auction marketplace. Its Next.js routes and assets live in this app, with marketplace views under `app/views`. Backend code lives in `@shared/mezatonline-lib` and marketplace messages in `@mezatonline/i18n`.

From the repository root, install with `pnpm install --frozen-lockfile`. Use the app's [environment template](.env.example) to configure `apps/mezatonline/.env.local` with credentials for the Mezatonline Supabase project. Its local configuration and migration history are in [supabase](supabase). Supabase keys use the same names as other apps. Marketplace-only settings use the `MEZATONLINE_` prefix.

- Start Mezatonline's local database with `pnpm mezatonline:db:start`. It uses port 55321 for the API and 55322 for Postgres. See [local setup](docs/development.md#first-run).
- Run `pnpm turbo dev --filter=mezatonline` and open <http://127.0.0.1:3100>.
- Run `pnpm turbo typecheck lint test --filter=mezatonline...` for workspace checks.
- Run `pnpm turbo build --filter=mezatonline` for the production build.
- Run `pnpm --filter mezatonline test:db` or `pnpm --filter mezatonline test:e2e` with local Supabase test fixtures. See the [testing guide](docs/testing.md).
