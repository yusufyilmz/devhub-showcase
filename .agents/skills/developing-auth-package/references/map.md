# Auth package map

Package `@shared/auth` in `packages/auth`.

| Export | File | Use |
| --- | --- | --- |
| `@shared/auth` | `src/index.ts` | `requireConfirmedUser`, `AuthAccessError`, `sameOrigin`, `AuthClient` |
| `@shared/auth/handlers` | `src/handlers/index.ts` | `createAuthHandlers` |
| `@shared/auth/client` | `src/client/index.ts` | Browser `createClient` |
| `@shared/auth/server` | `src/server/index.ts` | Server `createClient` |
| `@shared/auth/middleware` | `src/middleware/index.ts` | `updateSession` |
| `@shared/auth/config` | `src/config/index.ts` | Public Supabase URL and key |
| `@shared/auth/providers` | `src/providers/google-consent.ts` | One-time Google profile consent |
| `@shared/auth/providers` | `src/providers/google-profile-scopes.ts` | People API scopes and categories |

## App wiring

| App file | Role |
| --- | --- |
| `apps/my-dev-studio/src/features/auth/get-auth-handlers.ts` | Builds handlers with portfolio paths and `requireWorkspace` |
| `apps/my-dev-studio/src/features/auth/get-auth.ts` | Workspace guard used after identity exists |
| `apps/my-dev-studio/src/app/(platform)/auth/callback/route.ts` | Callback route |
| `apps/my-dev-studio/src/app/(platform)/login/actions.ts` | Google start |
| `apps/my-dev-studio/src/app/api/auth/session/route.ts` | Session |
| `apps/my-dev-studio/src/app/(platform)/login/page.tsx` | Login page |

Keep login presentation in the app view or shared UI. Pass actions from the login route.

## Invariants

- `requireConfirmedUser` demands `email_confirmed_at`.
- Return paths are options, never request input.
- `afterSignIn` sees a verified user only.
- Failed verification or provisioning clears the local session.
- Middleware refresh is not ownership.
- No service-role key in this package.
- Tests use fakes. They do not prove production OAuth or production RLS.

## Checks

```sh
pnpm --filter @shared/auth typecheck
pnpm exec vitest run --project @shared/auth packages/auth
```
