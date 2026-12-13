# Workspace map

Follow the [repository placement rules](../../../../AGENTS.md#apps-and-packages). Verify a public subpath in the owning manifest before importing it. Use `workspace:*` for internal dependencies and the [workspace catalog](../../../../pnpm-workspace.yaml) for external versions.

| Change | Entry point |
| --- | --- |
| Route, metadata or transport | [Studio routes](../../../../apps/my-dev-studio/app) |
| App-only screen or request binding | [Studio views](../../../../apps/my-dev-studio/views) and [services](../../../../apps/my-dev-studio/services) |
| Portable UI, sections or editors | [UI source](../../../../packages/ui/src) and [public exports](../../../../packages/ui/package.json) |
| Theme variables and foundations | [Theme source](../../../../packages/theme/src) |
| Validated document or API contract | [Shared types](../../../../packages/types/src) |
| Assistant workflow or CV generation | [Assistant source](../../../../packages/assistant/src) |
| Persistence, publication or calendar service | [Lib services](../../../../packages/lib/src/services) |
| Interface locale and translated labels | [Shared i18n](../../../../packages/i18n/src) |
| Marketplace routes, locale or screens | [Mezatonline routes and views](../../../../apps/mezatonline/app) and [messages](../../../../packages/mezatonline-i18n) |
| Marketplace operations or Supabase bindings | [Mezatonline backend](../../../../packages/mezatonline-lib) |
| App database configuration or migrations | [MyDevStudio Supabase](../../../../apps/my-dev-studio/supabase) or [Mezatonline Supabase](../../../../apps/mezatonline/supabase) |
| Browser tests | [Studio fixtures](../../../../apps/my-dev-studio/uitests) and [Mezatonline tests](../../../../apps/mezatonline/tests) |

Keep UI callbacks and fixtures independent of request credentials. Bind session, navigation and transport in the app.

Other package owners include `auth` (identity and sessions), `billing` (Stripe and entitlements), `env` (validated settings), `notifications` (web push), `config` (URLs, templates and appearance), `runtime` (browser hooks and client state), `trello` (board integrations) and `utils` (generic helpers and logging). Use the [Storybook scopes](../../../../apps/storybook-app/.storybook/story-scope.ts) to distinguish current components, legacy Studio views and combined migration checks.
