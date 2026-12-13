# Shared packages and future apps

The monorepo keeps reusable infrastructure separate from portfolio features:

| Package | Responsibility | Must not depend on |
| --- | --- | --- |
| `@shared/auth` | Supabase browser/server clients, verified identity, session refresh, Google/password/logout handlers | Portfolio documents, repositories, UI, app routes |
| `@shared/ui` | Controls, cards, editors, portfolio sections and shared CSS | Auth clients, database tables, app routes |
| `@shared/theme` | Design tokens and foundation CSS | Apps and UI packages |
| `@shared/lib` | Portfolio schemas, repositories, ownership and provisioning | Application route implementations |
| `apps/my-dev-studio` | Portfolio routes, page content and auth configuration | Other apps |
| `apps/mezatonline` | Marketplace routes, views and its own Supabase configuration | Other apps |
| `@shared/mezatonline-lib` | Marketplace services, repositories and Supabase bindings | Application route implementations |

Authentication verifies identity. Application guards and database policies still authorize access. The portfolio's `requireWorkspace` and main-owner review moderation stay in the portfolio app. They are not part of generic sign in and must not be reused to authorize workouts.

## Authentication in another Next.js app

Add `@shared/auth` and `@shared/ui` as `workspace:*` dependencies. Keep external versions in the workspace catalog. Add both packages to the app's `transpilePackages`.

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

Import `@shared/ui/foundation.css` once at the app root and add `@source` directives for the shared component source; see [Tailwind setup](tailwind.md). Set `data-theme="platform"` or `data-theme="studio"` alongside `data-mode="light"` or `data-mode="dark"` on the root. Use `data-brand` for an optional color override. Apps can override tokens and provide their own fonts.

Use declared entrypoints, listed in `packages/ui/package.json`:

```tsx
import { CollectionEditor, SortableList } from "@shared/ui/editors";
```

Both controls leave persistence to the caller. `SortableList` takes uniquely identified items and an accessible label, and reports the new order through `onChange`.

## Validation

Run `pnpm check`, `pnpm test`, `pnpm typecheck` and `pnpm build`.
