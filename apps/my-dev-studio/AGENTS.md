# MyDevStudio app

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

This file applies to `apps/my-dev-studio` only. Package name `my-dev-studio`. Use the [development decision map](../../.agents/skills/repo-development/SKILL.md#decision-map) to select a workflow. Start with [Studio](../../.agents/skills/repo-development/workflows/studio.md) for routes, screens and app bindings. Product notes are indexed in [docs/dev-studio](../../docs/dev-studio/README.md).

### Where code goes

Stop at the first yes. The full decision list is [docs/conventions.md](../../docs/conventions.md#where-code-goes).

1. A URL, metadata file, or HTTP handler belongs under `src/app`: `page`, `route`, `actions`, and other Next.js page variants only.
2. Feature-specific screens, server bindings, contracts and their tests belong together in `src/features/<domain>`.
3. App-wide UI belongs in `src/components`. App-wide infrastructure belongs in `src/lib`.
4. Reusable UI belongs in `@shared/ui`. Reusable services belong in `@shared/lib`. Generic helpers belong in `@shared/utils`.

Import shared components from their public package exports.

Outside `src/app`, use PascalCase for JSX files, such as `StudioHome.tsx`, and kebab-case for plain TypeScript, such as `get-home-links.ts`. Colocated JSX tests and stories use the component name. Files in `src/app` follow Next.js naming conventions.

The local Supabase config and migration history live in `supabase/`. Run `pnpm devstudio:db:start` from the repository root.

### Route rules

- A public profile route serves the published snapshot only. An unknown or private username is 404 and must not fall back to someone else's profile.
- Studio routes require the confirmed owner. Managed portfolios are a separate administrator flow. Transfer is explicit.
- Mutating personal APIs check origin, then the workspace guard. Profile saves keep the revision conflict response. Do not log the body.
- Do not publish a profile, transfer ownership, assign a role, or run a production migration as a side effect of editing a route.

### Checks

```sh
pnpm --filter my-dev-studio dev
pnpm --filter my-dev-studio typecheck
pnpm --filter my-dev-studio build
pnpm exec vitest run --project my-dev-studio apps/my-dev-studio/src/features/assistant/studio-assistant.test.ts
```

Colocate `route.test.ts` with `route.ts`. Browser tests live in `uitests/e2e/` and screenshot tests in `uitests/visual/`. Use fixtures, not production Supabase, Stripe, OpenAI, or Redis.
