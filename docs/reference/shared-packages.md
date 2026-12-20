# Shared packages in MyDevStudio

Use this guide to connect packages to a MyDevStudio app. To install UI on its own, start with [the consumer guide](../../packages/ui/README.md).

| Package | Responsibility | Must not depend on |
| --- | --- | --- |
| `@shared/auth` | Supabase browser/server clients, verified identity, session refresh, Google/password/logout handlers | Portfolio documents, repositories, UI, app routes |
| `@shared/ui` | Controls, cards, editors, section primitives, design tokens and foundation CSS | Other workspace packages, authentication, data access, app routes |
| `@shared/types` | Saved document schemas and appearance choices | Application routes or React components |
| `@shared/pageforge` | Site builders, templates and portfolio rendering | App routes or credentials |
| `@shared/lib` | Portfolio repositories, ownership and provisioning | Application route implementations |
| `apps/my-dev-studio` | Portfolio routes, page content and auth configuration | Other apps |

Authentication verifies identity. Application guards and database policies still authorize access. The portfolio's `requireWorkspace` and main-owner review moderation stay in the portfolio app. They are not part of generic sign in and must not be reused to authorize workouts.

## Authentication in another Next.js app

For an app in this workspace, add `@shared/auth` as a `workspace:*` dependency. Add `@shared/ui` if you use its components. Include the source packages you consume in `transpilePackages`.

Create typed Supabase clients using `@shared/auth/client` in browser code and `@shared/auth/server` on the server. The server factory reads Next.js cookies; `@shared/auth/middleware` exports `updateSession` for `proxy.ts`. These entrypoints remain separate so browser code does not import Next.js server APIs. Each app supplies its own Supabase URL and public key environment variables. No service-role key is used.

For example, a future fitness app could configure handlers as follows:

```ts
import { createAuthHandlers } from "@shared/auth/handlers";
import { createClient } from "@shared/auth/server";

export const auth = createAuthHandlers({
  afterSignIn: async (_client) => {
    // Optional fitness provisioning, using only the verified account.
    // Keep workout ownership checks and database RLS in the fitness domain.
  },
  callbackPath: "/auth/callback",
  createClient: () => createClient(), // Provide the fitness Database generic when available.
  loginPath: "/login",
  successPath: "/dashboard",
});
```

Route files export `auth.google` as POST, `auth.callback` as GET, `auth.signIn` as POST and `auth.signOut` as DELETE at the app's chosen paths. Mutating endpoints check the request Origin. Return paths come from server configuration, not query parameters or forwarded host headers. Both password and OAuth completion verify the user before application provisioning; failed verification/provisioning clears the local session.

Use `requireConfirmedUser(client)` from `@shared/auth` for protected server operations. Session-refresh middleware alone is not an authorization guard. Apply app-specific ownership checks and database RLS for every private resource.

Register each app's callback in Supabase and its origin in Google. Sharing auth code does not automatically share cookies across different domains. Whether future apps share one identity database or use separate Supabase projects is an explicit app configuration choice; this refactor does not change account/session scope.

## Components in another app

Use the [UI package guide](../../packages/ui/README.md) for installation, the account menu, sign-in, localized labels, reusable page controls and state. The [styling guide](../../packages/ui/docs/styling.md) covers Tailwind, optional styles and nested themes. UI can be installed independently of the authentication package.

## MyDevStudio integration

| Responsibility | Where to change it |
| --- | --- |
| Credential endpoints, legal links and translations | [Login route](../../apps/my-dev-studio/src/app/(platform)/login/page.tsx) and [layout labels](../../apps/my-dev-studio/src/lib/i18n/layout-labels.ts) |
| Saved preferences and notifications | [UI preferences](../../apps/my-dev-studio/src/components/site/page-shell/UiPreferences.tsx) and [page providers](../../apps/my-dev-studio/src/components/site/page-shell/PageProviders.tsx) |
| App CSS and source scanning | [Studio global stylesheet](../../apps/my-dev-studio/src/app/globals.css) loads the foundation, browser and document defaults, and PageForge portfolio styles. |
| Page and section editing | [PageForge](../../packages/pageforge/README.md#section-builder-reference) owns builders, portfolio layout and PDF settings. |

MyDevStudio uses the Tailwind PostCSS integration. Storybook uses [the Vite integration](../../apps/storybook-app/vite.config.ts). Dependency versions are pinned in the [workspace catalog](../../pnpm-workspace.yaml).

### Synchronize persisted choices

After changing a source in [the UI model list](../../tools/dev-tools/sync-ui-models/cli.ts), run `pnpm exec dev-tools sync-ui-models`. Add `--dry-run` to preview changes or `--check` to fail on stale copies without writing. After palette changes run `pnpm --filter @shared/ui generate:portfolio-tokens` too. A CLI test checks the packaged copies against their sources.

### Validate the integration

Run `pnpm verify:affected` and the affected builds. [Shared component checks](../../apps/my-dev-studio/tests/ui-component-styles.test.ts) and [app view checks](../../apps/my-dev-studio/tests/component-styles.test.ts) detect missing stylesheets. Browser checks cover Chromium with desktop and mobile viewports. Record other browser results separately.
