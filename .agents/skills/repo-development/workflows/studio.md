# Studio app

Read `apps/my-dev-studio/AGENTS.md` before editing the app. Paths below are relative to `apps/my-dev-studio`.

1. Find the route in `src/app`. Keep URL handling, metadata, HTTP responses and route-bound Server Actions there. Follow imports into `src/features/<domain>` for app-only views, server bindings and tests. App-wide UI and infrastructure belong in `src/components` and `src/lib`.
2. Preserve confirmed identity, origin, ownership and revision checks. Public routes read published snapshots only. Missing or private named profiles must never fall back to another owner. Let the route own the 404 and keep root layout lookups tolerant of absence.
3. For profile saves, inspect `src/features/pageforge/portfolios/profile-save.ts`. Distinguish stale revisions from username conflicts even when both return 409. Keep managed administrator and owner paths separate. For draft loss, trace the editor’s response into PageForge recovery. Inspect [runtime](runtime.md) only if a shared hook or store is involved.
4. For app wiring, run the matching action, service or route tests and `pnpm --filter my-dev-studio typecheck`. The profile-save test is `src/features/pageforge/portfolios/profile-save.test.ts`. For recovery, see `packages/pageforge/src/editor/portfolio/recovery/use-draft-recovery.test.tsx` at the repository root. Reproduce the actual rejection in the editor and verify the draft survives. A server status assertion alone cannot establish that. Run `pnpm build:studio` for routes or actions and check affected navigation, redirects or metadata.
