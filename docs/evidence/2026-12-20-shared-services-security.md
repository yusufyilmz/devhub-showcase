# Shared services security review, 2026-12-20

The team implemented local fixes for all 14 findings from the Claude Security review of `public-packages/services` and its Studio callers. Six findings were medium severity and eight were low. A repeat scan and deployment verification were still pending.

The scan ran on `main` at `560d29026f928fe85e31479db2b660af6c89ee5c` with uncommitted changes. The commit alone cannot reproduce the scanned tree. The IDs below match the private report from the 10:31:20 run.

## Changes in the local working tree

| ID | Severity | Change | Key files |
| --- | --- | --- | --- |
| F1 | Medium | Interview prep reserves the owner's Pro allowance before using the shared budget. A rejected attempt releases the reservation. | [Interview prep](../../apps/my-dev-studio/src/features/assistant/services/interview-prep.ts), [Studio operation](../../apps/my-dev-studio/src/features/assistant/services/studio-operation.ts) |
| F2 | Medium | Visitor chat applies client limits across conversations before charging shared quotas. | [Visitor limits](../../packages/lib/src/services/rate-limiter/portfolio-chat-limit.ts), [client address](../../apps/my-dev-studio/src/lib/client-address.ts) |
| F3 | Medium | Password sign-in checks client and account limits before contacting the provider. | [Auth handler](../../public-packages/services/src/auth/create-auth-handler.ts), [request limits](../../packages/lib/src/services/rate-limiter/request-limits.ts) |
| F4 | Medium | The default Studio development server listens only on loopback to restrict access to local test login. | [Studio scripts](../../apps/my-dev-studio/package.json) |
| F5 | Medium | Auth cookies use the Secure attribute outside development. Studio sends HSTS in production. | [Auth server](../../public-packages/services/src/auth/server.ts), [Studio configuration](../../apps/my-dev-studio/next.config.mjs) |
| F6 | Medium | Portfolio password attempts use the same validated client address as visitor chat. | [Access action](../../apps/my-dev-studio/src/app/[username]/access/actions.ts), [client address](../../apps/my-dev-studio/src/lib/client-address.ts) |
| F7 | Low | Public pricing limits requests and shares cached Stripe prices and concurrent refreshes within each server instance. | [Pricing route](../../apps/my-dev-studio/src/app/api/billing/pricing/route.ts) |
| F8 | Low | Free chat caps daily attempts per account, including failed attempts, before charging the shared budget. | [Free chat allowance](../../packages/lib/src/services/rate-limiter/free-chat.ts) |
| F9 | Low | Sign-in enforces the request size limit while reading the body. | [Auth handler](../../public-packages/services/src/auth/create-auth-handler.ts), [body reader](../../public-packages/services/src/http/read-body.ts) |
| F10 | Low | Web Push validates the endpoint path for each supported provider before delivery. | [Notification server](../../public-packages/services/src/notifications/server.ts) |
| F11 | Low | The Stripe webhook enforces the size limit while reading the raw body for signature verification. | [Webhook route](../../apps/my-dev-studio/src/app/api/billing/webhook/route.ts), [body reader](../../public-packages/services/src/http/read-body.ts) |
| F12 | Low | Checkout and portal requests have client and account limits. Portal creation also uses the account lock. | [Billing adapter](../../apps/my-dev-studio/src/features/billing/services/get-billing.ts), [gateway](../../public-packages/services/src/billing/gateway.ts) |
| F13 | Low | Studio assistant requests have a daily account cap. Job assistant requests use a separate budget. | [Assistant limits](../../packages/lib/src/services/rate-limiter/studio-assistant-limit.ts) |
| F14 | Low | CV imports have a daily account cap tied to the configured total budget. | [CV import limits](../../packages/lib/src/services/rate-limiter/cv-import-limit.ts) |

## Verification on December 20

| Check | Result |
| --- | --- |
| Vitest across Studio, shared services, lib and assistant | 932 tests passed across 209 files. Four Redis integration tests were skipped because Docker was unavailable. |
| Typechecks and shared services build | All four workspace typechecks and the shared services build passed. |
| Repository checks | Quick checks, imports, exports, boundaries, catalogs, documentation, links and secret scanning passed. |
| Full verification | `pnpm verify` stopped at the dependency audit because the npm registry was unreachable. |
| Studio production build | The Turbopack build stalled and was stopped. An isolated Webpack build reached type checking and failed on four route signatures. |
| Browser and hosted checks | The fixture server could not bind its local port. Browser checks, live provider checks and deployment verification did not run. |

## Follow-up

1. Rerun the dependency audit, Redis integration tests and Studio build in an environment with registry access and Docker. Resolve any remaining build errors.
2. Run the [request limits checklist](../testing/manual-testing.md#request-limits) with fixtures and an isolated HTTPS preview. Confirm the limits suit the target host. Outside Vercel, clients share a fallback bucket until the host supplies a trusted address.
3. Repeat the security review against the final revision. Record the revision, any remaining finding IDs and the verification outcome after deployment. Keep scan artifacts and reproduction details [private](../../SECURITY.md#report-a-vulnerability-privately).
