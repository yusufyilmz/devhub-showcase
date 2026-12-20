# Workspace map

Follow the [repository placement rules](../../../../AGENTS.md#apps-and-packages). Verify a public subpath in the owning manifest before importing it. Use `workspace:*` for internal dependencies and the [workspace catalog](../../../../pnpm-workspace.yaml) for external versions.

| Change | Entry point |
| --- | --- |
| Route, metadata or transport | [Studio routes](../../../../apps/my-dev-studio/src/app) |
| App-only screen or request binding | [Studio features](../../../../apps/my-dev-studio/src/features) |
| Portable UI, section building blocks or generic editor controls | [UI source](../../../../packages/ui/src) and [public exports](../../../../packages/ui/package.json) |
| PageForge builders, rendering, templates or document edits | [PageForge source](../../../../packages/pageforge/src) and [placement table](../../../../docs/conventions.md#pageforge) |
| Theme variables and foundations | [Theme source](../../../../packages/ui/src/styles) |
| Validated document or API contract | [Shared types](../../../../packages/types/src) |
| Assistant workflow or CV generation | [Assistant source](../../../../packages/assistant/src) |
| Persistence, publication or calendar service | [Lib services](../../../../packages/lib/src/services) |
| Interface locale and translated labels | [Shared i18n](../../../../packages/i18n/src) |

Keep UI callbacks and fixtures independent of request credentials. Bind session, navigation and transport in the app.

Other package owners include `auth` (identity and sessions), `billing` (Stripe and entitlements), `env` (validated settings), `notifications` (web push), `config` (URLs and templates), `types` (contracts and appearance options), `runtime` (browser hooks, storage keys and client state), `trello` (board integrations) and `utils` (generic helpers and logging). Use the [Storybook scopes](../../../../apps/storybook-app/.storybook/story-scope.ts) to select focused previews, UI snapshots or the full library with Studio views.
