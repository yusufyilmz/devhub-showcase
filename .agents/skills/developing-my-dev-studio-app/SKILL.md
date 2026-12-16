---
name: developing-my-dev-studio-app
description: "Change Studio Next.js routes, actions, metadata, app-only views or
  service bindings."
---

# Develop the Studio app

Read the [scoped app instructions](../../../apps/my-dev-studio/AGENTS.md). Use the [app map](references/map.md) to locate a real route or action, its service and its view. Change the narrowest owner that can implement the behavior.

- Keep Next.js entry points in `src/app`. Group app-only screens, server bindings and tests in `src/features/<domain>`. Keep infrastructure shared across features in `src/lib` and app-wide UI in `src/components`. Pass route-bound actions and navigation into screens.
- Reuse presentation from the public `@shared/ui` subpaths. Shared persistence belongs in `@shared/lib`, validated contracts in `@shared/types`, and assistant workflows and PDF rendering in `@shared/assistant`.
- For mutations, preserve the current entry point's identity, origin, ownership and input checks. Preserve revision conflicts on saves. Public reads use the published snapshot. Follow the [business rules](../mydevstudio-business/SKILL.md) when changing publication, transfers or CV visibility.
- Keep layout lookups tolerant of missing profiles. The route that owns the URL can return a 404. Check metadata, sitemap, redirects and auth callbacks when moving routes.
- Colocate tests with the changed action, handler or service. For example, run `pnpm exec vitest run --project my-dev-studio apps/my-dev-studio/src/features/portfolios/profile-save.test.ts`. Check the affected view or browser flow for UI changes.

Use `pnpm dev:studio`, `pnpm --filter my-dev-studio typecheck` and `pnpm build:studio` for app development. Fixture builds and browser checks are in the [verification workflow](../mydevstudio-development/references/workflow.md).
