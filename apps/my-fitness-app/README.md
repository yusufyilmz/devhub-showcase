# My Fitness Studio app

Next.js app for the fitness workspace, package name `my-fitness-app`. Routes live in `app/`. Task screens live in `views/`. App session, workspace, and notification bindings live in `services/`. Task rules and repositories live in `@shared/lib`. Shared sign-in is `@shared/auth`. Controls are `@shared/ui`. Push delivery is `@shared/notifications`.

## Run

From the repository root, use the Node and pnpm versions pinned by `.nvmrc` and the root `package.json`:

```sh
pnpm --filter my-fitness-app dev
```

Open [http://localhost:3002](http://localhost:3002). The signed-out demo is [http://localhost:3002/preview](http://localhost:3002/preview). Copy [`.env.example`](.env.example) to `.env.local` and set the Supabase URL, publishable key, and server-only `SUPABASE_DB_URL`. Add `http://localhost:3002/auth/callback` to that project's redirect URLs. Sign in at [http://localhost:3002/login](http://localhost:3002/login).

Development and production builds use Turbopack through the Next.js default. Restart the dev server after switching from Webpack. If its cache causes startup errors, stop the server and run `pnpm --filter my-fitness-app clean` before restarting.

Appearance uses the same theme controls as MyDevStudio. Each site stores its choice on its own origin.

## Checks

```sh
pnpm --filter my-fitness-app test
pnpm --filter my-fitness-app typecheck
pnpm --filter my-fitness-app build
```

The test suite does not need database credentials. Browser checks and the full gate are in [testing](../../docs/testing.md).

## Read next

| Guide                                              | Read it for                               |
| -------------------------------------------------- | ----------------------------------------- |
| [Fitness guides](../../docs/fitness-app/README.md) | Tasks, agenda, storage, and manual checks |
| [Deployments](../../docs/deployments.md)           | Which pushes ship this app                |
| [Notifications](../../docs/notifications.md)       | Browser push and reminders                |
