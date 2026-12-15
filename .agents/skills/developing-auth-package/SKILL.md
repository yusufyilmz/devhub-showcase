---
name: developing-auth-package
description: "Change Supabase sessions, origin checks, auth handlers, Google
  consent or People API scopes in @shared/auth."
---

# Authentication

`requireConfirmedUser` verifies `auth.getUser()` and `email_confirmed_at`. Middleware refreshes the session. Portfolio authorization remains in the app, services and RLS. Keep service-role credentials out of this flow.

- In `createAuthHandlers`, reject mutations with a missing or mismatched origin. Use configured local return paths. Reject protocol-relative URLs and backslashes. Never derive redirects from a query parameter or forwarded host.
- The [Studio binding](../../../apps/my-dev-studio/src/features/auth/get-auth-handlers.ts) supplies the cookie-bound server client and runs `requireWorkspace` after verification. Clear the local session on verification or provisioning failure. Preserve request-scoped caching and separate browser, server and middleware entries. Environment changes may require updating registered callback URLs and Google origins.
- For profile imports, update consent, minimal scopes, reviewed field mappings and the app binding together. Keep provider tokens out of profiles and logs. See the [provider and handler map](references/map.md) for entry points and tests. Consult the [business rules](../mydevstudio-business/SKILL.md) for post-login ownership changes.

Run `pnpm --filter @shared/auth typecheck` and the affected auth tests. Use synthetic identities to cover unconfirmed users, rejected origins and return paths, and failed provisioning. For changed app wiring also run the `my-dev-studio` callback and login action tests.
