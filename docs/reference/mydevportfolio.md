# MyDevPortfolio and Studio route ownership

[MyDevPortfolio](../../apps/mydevportfolio/package.json) runs on port 3002 and edits portfolios. [MyDevStudio](../../apps/my-dev-studio/package.json) runs on port 3001 and keeps the existing public URLs, PageForge sites, moderation, managed portfolios and the original editor. Stopping either editor requires no data transfer.

## Account and draft

Use one Supabase project per environment. Studio owns [migrations](../../apps/my-dev-studio/supabase/migrations), the [handle registry](../../apps/my-dev-studio/supabase/migrations/20261204093000_handle_claims.sql) and the [scheduled publication worker](../../apps/my-dev-studio/src/app/api/cron/publications/route.ts). Keep production credentials and data out of local tests.

| Request | Host | Authority and behavior |
| --- | --- | --- |
| Sign in, provider callback, sign out | Each app uses its own origin | Register each approved callback URL independently. MyDevPortfolio uses `/login`, `/auth/callback` and `POST /logout`. A successful sign-in goes to `/start` with an optional recognized layout. |
| Resume or set up | MyDevPortfolio | Resolve the confirmed account through [the shared workspace](../../packages/lib/src/services/profile/index.ts). A new account gets a private record once. An unfinished setup or unclaimed username goes to `/setup`. Never link a placeholder username. |
| Edit and save | Either app at `/{username}/edit` | Read the signed-in owner's draft first and compare the requested name. A mismatched name returns 404. Reject cross-origin mutations. Compare profile ID and saved revision on the server. An older tab must reload or recover its edits before saving again. |
| Private PDF | MyDevPortfolio at `/api/cv` or the original Studio editor | Recheck the account and requested profile against the saved draft. Keep responses private and uncached. Handle saved variants within their owner's scope. |
| Publish, schedule or withdraw | Editor on the signed-in host | [Shared publication](../dev-studio/publication.md) checks permission and revision. Explicit publication replaces the website and CV snapshots atomically with separate field selections. Scheduling needs the existing Studio worker. Withdrawal removes public access and keeps the draft. |

Use `MYDEVPORTFOLIO_ORIGIN` for authoring and `MYDEVSTUDIO_ORIGIN` for [public and fallback links](../../apps/mydevportfolio/src/utils/origins.ts). Use HTTPS outside loopback and separate hostnames for isolated previews. Each app handles its own session. Cookie names differ because cookies ignore port numbers. The destination must authenticate the owner again. Never include a session, draft, user ID, management grant or arbitrary return URL in an app link.

## Studio route baseline

The following are expected outcomes from [Studio routing](../../apps/my-dev-studio/next.config.mjs) and its [published readers](../../apps/my-dev-studio/src/features/pageforge/portfolios/public/get-profile.ts). The examples use fictional handles. Status codes describe direct requests before following redirects.

| Studio path | Status and canonical destination | Source and restrictions |
| --- | --- | --- |
| `/alex-demo` | 200 at this Studio URL | Published website snapshot. An unlisted portfolio stays reachable with `noindex, nofollow` and is omitted from the sitemap. |
| `/alex-demo/cv.pdf` | 200, or 404 without access | Published CV snapshot. `?view=1` requests an inline response. |
| `/alex-demo/icon.svg`, `/alex-demo/share.png` | 200, or 404 without access | Generated from the permitted website snapshot. |
| `/alex-demo/chat` | 200 for an eligible publication, otherwise 404 | Main portfolio or enabled premium chat. Password-protected portfolios have no visitor chat, including after unlocking. |
| `/alex-demo/access` | 200 for a password gate, otherwise 404 | The locked root redirects here with 307. Successful unlock grants temporary access for this profile. Republish revokes that grant. |
| `/alex-old` plus an optional `/cv.pdf`, `/icon.svg` or `/share.png` | 308 to the current published handle with the same suffix | Retained aliases resolve directly to the latest publication. The PDF preserves `?view=1`. A draft rename alone leaves every public URL unchanged. |
| `/missing-portfolio`, withdrawn name or alias | 404 for the root and public outputs | No fallback to a default owner or to an editable document. |
| `/alex-demo/edit`, `/alex-demo/review` | 307 to `/login` without authorization, 404 on a mismatched handle | The editor requires the owner's workspace. Review moderation additionally requires the main portfolio's moderator. |
| `/studio/portfolios`, `/studio/portfolios/{id}` | 200 for authorized management, otherwise 404 | Check membership, then the manager's assignment for that specific unowned portfolio. |
| `/p/{id}`, `/portfolios/{id}` | 307 to `/portfolios/{id}`, then 307 to the published username when available | The ID-based page reads an accessible publication. The ID-based `/cv.pdf` serves the permitted CV directly or returns 404. |
| `/s/studio-demo/about` | 307 to `/studio-demo/about` | Legacy site redirect. Public reads still pass through Studio release checks. |
| `/studio-demo`, `/studio-demo/about` | 200 for a live release, 307 for a retained site path, 404 for a missing or unreadable page | With `PAGEFORGE_BUILDER=true`, the released site wins at the root. Only absence of a release permits a portfolio lookup. Nested authored routes use released pages or collections. With the flag off, site-only handles and subpages return 404. A valid portfolio still loads in either mode. |

Studio serves approved release media at `/api/pageforge/media/{handle}/{assetId}`. Private site files stay under authorized Studio routes. Withdrawing the release removes visitor access to its media.

The [domain proxy](../../apps/my-dev-studio/src/proxy.ts) rewrites a verified active host to its own Studio release. It redirects a known inactive domain to the hosted path and rejects unknown hosts. Preserve the [PageForge release boundary](pageforge-release-boundaries.md) and never redirect an entire handle namespace into the editor.

## Rehearsal and rollback

Studio's editor link stays unchanged. The [handoff adapter](../../apps/mydevportfolio/uitests/compatibility/owner-handoff.ts) runs only in the test harness. No production switch or additional Studio link is installed.

1. Run the unit test below without starting either app. The adapter verifies the Studio fixture session and reads only the confirmed user's primary profile. It returns the existing Studio editor URL by default. A management assignment alone grants no handoff.
2. Run the [compatibility suite](../../apps/mydevportfolio/uitests/compatibility/studio.spec.ts). It opts in with `enabled: true` and the exact fixture origin. The anonymous probe must redirect from [Start](http://127.0.0.1:3102/start) to the same host's login. Missing configuration, an unexpected redirect or an outage leaves only Studio available. The adapter never forwards the Studio session or any profile data.
3. Check that the second tab requires its own login, then opens the same owner's saved draft. The test disables the option again, blocks browser access to MyDevPortfolio and clicks Studio's original editor link. Saving privately should leave the published page unchanged.

Build both fixture apps, then run the checks from the repository root.

```sh
pnpm exec vitest run --project mydevportfolio apps/mydevportfolio/uitests/compatibility/owner-handoff.test.ts
pnpm --filter my-dev-studio build:e2e
pnpm --filter mydevportfolio build:e2e
MYDEVPORTFOLIO_COMPAT=1 pnpm --filter mydevportfolio exec playwright test compatibility
```

The test servers use Studio on `localhost:3100`, a disposable Supabase transport fixture on `127.0.0.1:3101`, MyDevPortfolio on `127.0.0.1:3102` and a second Studio process with the builder disabled on `localhost:3103`. The [site test](../../apps/mydevportfolio/uitests/compatibility/pageforge.spec.ts) exercises local PGlite releases. These tests use synthetic sessions. Check the real provider, preview callback configuration and hosted domain routing separately before rollout.
