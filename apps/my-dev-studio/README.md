# MyDevStudio app

Next.js app for MyDevStudio. The workspace package is `my-dev-studio`.

- `src/app` owns routes, layouts, metadata and route-bound Server Actions.
- `src/features` groups screens, server bindings, stories and tests by feature.
- `src/layout` holds page shells and menus, `src/i18n` locale helpers, `src/styles` global CSS and fonts, and `src/lib` shared infrastructure.
- `public`, `supabase`, `scripts` and `uitests` hold static assets, database setup, tooling and browser tests.

Reusable UI lives in `@mydevstudio/ui`, editor building blocks in `@internal/pageforge`, and reusable server operations in `@internal/lib`.

## Run

From the repository root, with Node `>=26` and pnpm 11:

```sh
pnpm --filter my-dev-studio dev
```

Open [http://localhost:3001](http://localhost:3001). Copy [`.env.example`](.env.example) into `.env.local` for credentials. Setup details, shared commands, and deployment are in the [repository README](../../README.md).

## Read next

| Guide                                            | Read it for                                 |
| ------------------------------------------------ | ------------------------------------------- |
| [Studio guides](../../docs/dev-studio/README.md) | Accounts, sections, billing, and assistants |
| [Architecture](../../docs/architecture.md)       | Package boundaries                          |
| [Testing](../../docs/testing.md)                 | Unit tests, browser tests, and CI           |
