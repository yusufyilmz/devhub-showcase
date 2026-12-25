# Workspace map

Follow the [repository placement rules](../../../../AGENTS.md#apps-and-packages). Verify a public subpath in the owning manifest before importing it. Use `workspace:*` for internal dependencies and the [workspace catalog](../../../../pnpm-workspace.yaml) for external versions.

| Change | Entry point |
| --- | --- |
| Route, metadata or transport | [Studio routes](../../../../apps/devstudio/src/app) |
| App-only screen or request binding | [Studio components](../../../../apps/devstudio/src/components) and [server bindings](../../../../apps/devstudio/src/lib) |
| CLI commands and package checks | [Development tools](../../../../public-packages/devtools/README.md) |
| Portable UI, section building blocks or generic editor controls | [UI source](../../../../public-packages/ui/src) and [public exports](../../../../public-packages/ui/package.json) |
| PageForge builders, rendering, templates or document edits | [PageForge source](../../../../packages/pageforge/src) and [placement table](../../../../docs/conventions.md#pageforge) |
| Theme variables and foundations | [Theme source](../../../../public-packages/ui/src/styles) |
| Validated document or API contract | [Shared types](../../../../packages/types/src) |
| Assistant workflow or CV generation | [Assistant source](../../../../packages/assistant/src) |
| Authentication, billing logic, Redis cache, rate limiting or Web Push | [Shared services](../../../../public-packages/services/README.md) |
| Persistence, publication or calendar service | [Lib services](../../../../packages/lib/src/services) |
| Interface locale and translated labels | [Shared i18n](../../../../packages/config/src/i18n) |

Keep UI callbacks and fixtures independent of request credentials. Bind session, navigation and transport in the app.

Use `@mystudio/ui/billing` for billing presentation and [Studio billing](../../../../apps/devstudio/src/lib/billing) for plan rules, assignment and persistence. Workspaces in `public-packages/` cannot import `@internal/*` or app code.

Other package owners include `config` (validated settings, locales, URLs and templates), `types` (contracts and appearance options), `runtime` (MyStudio browser state with no single owner: theme, storage key names, account preferences and shared Studio contexts), `trello` (board integrations) and `utils` (generic helpers and logging). Use the [Storybook scopes](../../../../apps/storybook-app/.storybook/story-scope.ts) to select focused previews, UI snapshots or the full library with Studio views.
