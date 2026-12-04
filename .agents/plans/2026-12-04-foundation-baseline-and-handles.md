# Foundation: visual baseline (PFG-029) and shared handle namespace (PFG-030)

Status: draft, awaiting approval. Sources: Notion pages "Capture the existing visual baseline and define shared navigation patterns" (PFG-029, implementation order 2) and "Define and enforce the shared public handle namespace" (PFG-030, order 3). Both are P0, Not started, in the "Foundation and rollout" epic. Both depend on "Set routing, ownership and release boundaries" and related pages I have not read.

## What the code does today

- **Portfolio usernames:** `/[username]`. Unique in `portfolio_profiles.username`. Format `^[a-z0-9]+(-[a-z0-9]+)*$`, 3–50 characters. Reserved list duplicated in `packages/lib/src/schemas/profile/username.ts` and the SQL check in `supabase/migrations/20261028172419_cv_usernames.sql`: admin, api, auth, p, reviews, login, logout, edit, settings, new, account, cv, www, plus studio.
- **PageForge sites:** `/s/[handle]`. Unique in `sites.handle` (`supabase/migrations/20261202090000_pageforge_drafts.sql`). Same format rule, but the reserved list is not applied, so `/s` and locale segments are not blocked.
- **Aliases:** `20261103140000_retained_username_aliases.sql` keeps retired usernames as reserved identifiers.
- **Not covered yet:** a single claim path across both tables, collision checks across them, and multiple handles per account.

## PFG-029: visual baseline and navigation patterns

Goal: reviewers can compare proposed navigation with current screens.

Plan:

1. Inventory the surfaces named in Notion: homepage, public portfolio, restaurant starter, Studio editor, Assistant, Calendar, Board, Fitness.
2. Capture screenshots with fictional fixtures at 375×812, 768×1024 and 1440×900. Add 320 px, 200% zoom, focus and reduced-motion passes. Store them under `docs/` or the design folder, and record which views support light, dark, alternate brands and density.
3. Record long Turkish labels and loading, empty, error, access-denied and disabled states, using existing Storybook stories where they exist.
4. Write a mapping table: each proposed navigation element → existing `@shared/ui` header, shell, button, dialog or token. Flag anything that needs a new variant. Use the existing theme and component variants (see `DESIGN.md` and the UI package skill).
5. Don't change visuals in this task; it produces evidence and a mapping only.

Done when: the baseline images and mapping exist, every listed state is covered or marked missing, and the mapping is reviewed.

Open: the V12 design pages (five for PFG-029, four for PFG-030) are linked from Notion but I have not read them. I'll read them before finalising the mapping.

## PFG-030: shared public handle namespace

Goal: personal and business sites share one address space with clear owners.

Plan:

1. **Inventory:** list every current username, PageForge handle, alias, top-level route and per-site built-in path. Output a collision report.
2. **Reserved set:** one source of truth. Top level: all current platform routes plus `s`, `en`, `tr`, `p`, `studio`, `reviews`, `admin`, and so on. Per handle: private tool and built-in paths. Generate the SQL constraint and the TypeScript list from the same definition, or add a test that fails when they drift.
3. **Single claim path:** one table or function for claims keyed to the verified owner and site ID. A unique constraint on the normalized name gives one winner under concurrent claims. Both portfolio usernames and site handles go through it.
4. **Resolution:** `/[name]` and `/s/[name]` resolve through the same claim record. Aliases stay reserved.
5. **Authored slugs:** validate PageForge page and collection slugs against the reserved and collision rules.
6. **Migration:** preview first. Keep legitimate existing claims, and list conflicts for explicit resolution. Nothing is applied without review.
7. **Multiple handles per account:** allowed, subject to the same claim path.

Tests: normalization, reserved names, cross-owner collision, concurrent claims (one winner), authorization, existing portfolios and PageForge sites resolving to their correct owners, and migration preview output on a disposable Supabase database.

Done when: both acceptance boxes in Notion pass with evidence, and the migration report has been reviewed.

## Sequence

1. Read the V12 design pages and the dependency pages (routing and ownership boundaries, owner-scoped tables, redirects).
2. PFG-030 inventory and reserved set (needs the routing decision first).
3. PFG-030 claim path and migration preview.
4. PFG-029 baseline capture and mapping, in parallel with step 3.
5. Each step verified under `AGENTS.md`. Note: `pnpm check:secrets` is now clean.

## Calls I made

- Reserved names are one list, generated or tested, not two hand-maintained copies.
- Locale segments `en` and `tr` are reserved at the top level now, to protect the `/tr` plan.
- PFG-029 changes no visuals; it only produces evidence.
- Migrations go through a preview before any change.

## Dependency findings (read 2026-12-04)

- **Routing decided (2026-12-04): top-level `/<handle>`.** Previous conflict below kept for the record.
- **Routing conflict (resolved).** The repo decision record (`docs/reference/pageforge-release-boundaries.md`, from PFG-002, status In review) keeps the public path `/s/<handle>` for the pilot and says to keep handles fixed. The Notion product page (updated today) moves sites to the top-level `/{handle}`, with `/s/{handle}` redirecting once content is available there, and reserves `studio`, `login`, `api`, `en`, `tr` at the top level.
- **Locale placement** (Notion): optional translations go after the handle, e.g. `/olive-kitchen/tr/about`. Platform `/` and `/tr` stay as in the i18n plan.
- **Shared namespace:** legacy portfolio `/{username}` and sites both need one claim registry. Today the repo keeps a separate site-handle registry, which PFG-030 must replace.
- **Hosted check before enabling `/s` or top-level routes:** confirm no hosted draft, snapshot or alias claims `s`.
- **Product rules to respect:** new pages start private; hiding a menu link keeps the URL public; private drafts stay out of caches and indexes; legacy `/{username}`, `/edit`, `/cv.pdf` and `/chat` keep working.
- **Visual references (V12):** the mockup screens list `/{handle}/studio`, `/{handle}/portfolio`, `/{handle}/cv.pdf`, `/{handle}/chat`, `/{handle}/edit`, `/{handle}/about`, `/{handle}/pricing`. The mapping in step 4 uses these paths.

## Decision record

- Sites move to `/<handle>` (Notion product plan). `/s/<handle>` redirects after the content is served there.
- Inventory and drift findings: `.agents/plans/2026-12-04-handle-inventory.md`.

## Decision record (2026-12-05, final routing rule)

- Everything moves under `/{handle}`, except the top-level paths `/` (home), `/login`, `/api` and `/fonts`, which stay as they are.
- Top-level names that stay reserved for the platform: `/`, `/login`, `/api`, `/fonts`. Also reserved, to keep locale and legacy behavior: `en`, `tr`, `s`, `p`, `reviews`, `admin`, `share.png`, `cv.pdf`, `studio`, `edit`, `chat` (exact handling of `studio` and `tr` is still open, see below).
- Open: the current account-level `/studio` (site list and account tools) would move to `/{handle}/studio` under this rule. Its home (the account view) has no handle yet, so it needs a decision.
