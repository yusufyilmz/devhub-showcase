# Authentication and consent

Start in `packages/auth/src`. For app wiring inspect `apps/my-dev-studio/src/features/auth/get-auth-handlers.ts`.

1. Keep browser, server and middleware clients separate. Middleware refreshes sessions. Use `requireConfirmedUser` to verify `auth.getUser()` and `email_confirmed_at`. Only then run the app’s `requireWorkspace` hook. Clear the local session on verification or provisioning failure. Preserve request-scoped caching.
2. In `handlers/create-auth-handler.ts`, reject missing or mismatched origins on mutations. Use configured local return paths. Reject protocol-relative URLs and backslashes. Never trust a query value or forwarded host for redirects. Keep service-role credentials out of this flow.
3. For Google imports, coordinate consent and minimal scopes in `providers` with reviewed field mapping, the app binding and registered callback configuration. Keep provider tokens out of profiles. Portfolio access remains subject to app guards, service owner filters and RLS.
4. Run `pnpm exec vitest run --project @shared/auth packages/auth`. Cover unconfirmed users, rejected origins, unsafe returns and failed provisioning. For changed app wiring run the callback and login tests under `apps/my-dev-studio/src/app/(platform)`. Report live OAuth and RLS checks separately.
