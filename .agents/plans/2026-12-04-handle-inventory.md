# Handle namespace inventory (PFG-030, read-only)

Decision (2026-12-04): sites move to top-level `/<handle>`; `/s/<handle>` redirects after the same content is served there. Source: Notion product plan.

## Top-level single-segment paths in the app

| Path                    | Source                                                                |
| ----------------------- | --------------------------------------------------------------------- |
| `/`                     | `apps/my-dev-studio/app/page.tsx`                                     |
| `/login`                | `app/login/page.tsx`                                                  |
| `/studio`               | `app/studio/`                                                         |
| `/cv.pdf`, `/share.png` | `app/cv.pdf/`, `app/share.png/`                                       |
| `/p`                    | `app/p/` (`/p/[id]`, `/p/examples/[slug]`)                            |
| `/s`                    | `app/s/[handle]/[[...path]]` (no top-level `/s` route; `s` unclaimed) |
| `/reviews`              | `app/(site)/reviews/`                                                 |
| `/{username}`           | `app/[username]/page.tsx` (portfolio)                                 |

Per-username sub-routes that a handle must not take: `access`, `chat`, `cv.pdf`, `edit`, `icon.svg`, `review`.

## Reserved names: drift found

| Source | Names |
| --- | --- |
| TypeScript `packages/lib/src/schemas/profile/username.ts` | admin, api, studio, auth, p, reviews, login, logout, edit, settings, new, account, cv, www |
| SQL `supabase/migrations/20261028172419_cv_usernames.sql` | admin, api, auth, p, reviews, login, logout, edit, settings, new, account, cv, www (**no `studio`**) |
| Not reserved anywhere | `s`, `en`, `tr`, `share.png`, `cv.pdf` at top level, the per-handle sub-routes |

## Claim tables

- Portfolio usernames: `portfolio_profiles.username` (unique), plus `private.portfolio_username_aliases` (retained former usernames). Aliases and usernames conflict-check each other via trigger.
- Sites: `sites.handle` (unique, format check, 3–50 characters). No reserved check, no link to portfolio usernames or aliases.
- Result: one site and one portfolio can share a name, and the top-level route becomes ambiguous once sites move to `/<handle>`.

## Not verifiable from the repo

- Hosted data: whether any draft, snapshot or alias already claims `s`, or a site handle collides with a username. Needs approved read-only queries in the hosted database, as PFG-002 requires.

## Implications for the build

1. One reserved list, generated into the TypeScript and SQL constraints, plus a test that fails on drift. This fixes the missing `studio` in SQL.
2. Add `s`, `en`, `tr`, `share.png`, and the per-handle sub-routes to the reserved set.
3. One claim registry across `portfolio_profiles`, aliases and `sites`, so a name can have only one owner.
4. Preflight query before enabling `/<handle>` routes in hosted environments.
