# Local development

Run these commands from the DevHub Showcase root. Use the repository's Node and pnpm versions, the Supabase CLI, and a running Docker engine.

## First run

```sh
pnpm install --frozen-lockfile
pnpm mezatonline:db:start
pnpm mezatonline:db:status
```

Copy the [environment template](../.env.example) to `apps/mezatonline/.env.local`. Use the local API URL and publishable key from the status command. Start `pnpm --filter mezatonline dev` and open <http://127.0.0.1:3100>.

| Local service                  | Port  |
| ------------------------------ | ----- |
| API                            | 55321 |
| Postgres                       | 55322 |
| Supabase Studio (full startup) | 55323 |
| Mail                           | 55324 |
| Edge Inspector                 | 55328 |

Mezatonline runs under the local project ID `devhub-mezatonline`. For MyDevStudio's Supabase project, run `pnpm devstudio:db:start` from the repository root. Run `pnpm mezatonline:db:stop` to stop Mezatonline's local project.

The default startup skips Supabase Studio and the image transformation service. To switch to the full stack, run `pnpm mezatonline:db:stop` and then `pnpm mezatonline:db:start:full`.

## Daily loop

| Task           | Command                             |
| -------------- | ----------------------------------- |
| Start the app  | `pnpm --filter mezatonline dev`     |
| Unit tests     | `pnpm --filter mezatonline test`    |
| Database tests | `pnpm --filter mezatonline test:db` |
| Build          | `pnpm --filter mezatonline build`   |

The database suite uses the local Postgres URL on port 55322 by default. See [testing](testing.md) for browser fixtures. Keep the Supabase test admin key in the server-side test environment.

## Where to edit

| Change                                        | Location                   |
| --------------------------------------------- | -------------------------- |
| Routes and server actions                     | `app/[locale]/`            |
| Feature screens                               | `app/views/`               |
| Supabase bindings and marketplace data access | `packages/mezatonline-lib` |
| Schema and RPCs                               | `supabase/migrations/`     |

## Related docs

- [Testing](testing.md)
- [Conventions](conventions.md)
- [Architecture](architecture.md)
- [Deployments](deployments.md)
- [Observability](observability.md)
- [Root README](../README.md)
