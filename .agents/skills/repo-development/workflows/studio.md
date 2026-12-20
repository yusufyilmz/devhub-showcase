# Studio app

Read this before editing the app. Paths below are relative to `apps/my-dev-studio`, package `my-dev-studio`. Product notes are in [docs/dev-studio](../../../../docs/dev-studio/README.md).

This Next.js version may differ from what you know. Read the matching guide in `node_modules/next/dist/docs/` before writing Next.js code.

When moving routes, preserve public URLs and check callers, metadata, `src/app/sitemap.ts`, redirects and auth callbacks. Keep request size limits and input validation at the entry point or its binding. Test oversized requests, including the 413 response for profile saves.

1. Find the route in `src/app`. Keep URL handling, metadata, HTTP responses and route-bound Server Actions there. Follow imports into `src/features/<domain>` for app-only views, server bindings and tests. App-wide UI and infrastructure belong in `src/components` and `src/lib`. For anything else, use the [placement list](../../../../docs/conventions.md#where-code-goes).
2. Preserve confirmed identity, origin, ownership and revision checks. Mutating personal APIs check origin first, then the workspace guard. Studio routes require the confirmed owner, and ownership transfer is always explicit. Public routes read published snapshots only. Missing or private named profiles return 404 and must never fall back to another owner. Never log request bodies. Editing a route must not publish a profile, transfer ownership, assign a role or run a production migration as a side effect. Let the route own the 404 and keep root layout lookups tolerant of absence.
3. For profile saves, inspect `src/features/pageforge/portfolios/profile-save.ts`. Distinguish stale revisions from username conflicts even when both return 409. Keep managed administrator and owner paths separate. For draft loss, trace the editor’s response into PageForge recovery. Inspect [runtime](runtime.md) only if a shared hook or store is involved.
4. For app wiring, run the matching action, service or route tests and `pnpm --filter my-dev-studio typecheck`. The profile-save test is `src/features/pageforge/portfolios/profile-save.test.ts`. For recovery, see `packages/pageforge/src/editor/portfolio/recovery/use-draft-recovery.test.tsx` at the repository root. Reproduce the actual rejection in the editor and verify the draft survives. A server status assertion alone cannot establish that. Run `pnpm build:studio` for routes or actions and check affected navigation, redirects or metadata.

## Files and tests

- Outside `src/app`, use PascalCase for JSX files, such as `StudioHome.tsx`, and kebab-case for plain TypeScript, such as `get-home-links.ts`. Colocated JSX tests and stories use the component name. Files in `src/app` follow Next.js naming, with `route.test.ts` beside `route.ts`.
- Run one test file from the repository root with `pnpm exec vitest run --project my-dev-studio <file>`. Browser tests live in `uitests/e2e` and screenshot tests in `uitests/visual`. Use fixtures, never production Supabase, Stripe, OpenAI or Redis.
- The local Supabase config and migrations live in `supabase`. Run `pnpm supabase:start` from the repository root.
