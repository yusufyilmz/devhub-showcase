# DevStudio app

Next.js app for MyStudio. The workspace package is `devstudio`.

- `src/app` owns routes, layouts, metadata and route-bound Server Actions.
- `src/components` holds screens, page shells and menus, grouped by domain, with their stories and tests.
- `src/lib` holds server bindings and shared infrastructure, and `src/actions` shared Server Actions.
- `src/providers`, `src/stores` and `src/hooks` hold client state, `src/styles` global CSS, and `src/fonts` fonts.
- `public`, `supabase`, `scripts` and `uitests` hold static assets, database setup, tooling and browser tests.

Reusable UI lives in `@mystudio/ui`, editor building blocks in `@internal/pageforge`, and reusable server operations in `@internal/lib`.

## Run

From the repository root, with Node `>=26` and pnpm 11:

```sh
pnpm --filter devstudio dev
```

Open [http://localhost:3001](http://localhost:3001). Copy [`.env.example`](.env.example) into `.env.local` for credentials. Setup details, shared commands, and deployment are in the [repository README](../../README.md).

## Read next

| Guide                                            | Read it for                                 |
| ------------------------------------------------ | ------------------------------------------- |
| [Studio guides](../../docs/dev-studio/README.md) | Accounts, sections, billing, and assistants |
| [Architecture](../../docs/architecture.md)       | Package boundaries                          |
| [Testing](../../docs/testing.md)                 | Unit tests, browser tests, and CI           |
