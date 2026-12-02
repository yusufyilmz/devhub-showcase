# PageForge routing, ownership and release boundaries

**Task** [PFG-002](https://app.notion.com/p/42831f7bdb568134a15cf1b7af35486d)

This decision record guides the generic workspace, database and publishing work. The [PFG-001 reuse audit](pageforge-builder-audit.md) covers the current portfolio renderer and section contracts. The [sizing prototype](../../tools/test/fixtures/pageforge-release-sizing.mjs) exercises the proposed data split with disposable data.

## Routes and identity

| Surface                | Route                                                                           | Authority                                                                                                                 |
| ---------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Builder workspace      | `/studio/sites/<siteId>/pages/<pageId>`                                         | Verified owner session, with the page ID scoped to the site ID. Site settings and preview follow the same owner boundary. |
| Generic public site    | `/s/<handle>` and `/s/<handle>/<slug>`                                          | Active public release. The selected homepage uses the site root. Secondary pages use published slugs.                     |
| Existing portfolio     | `/<username>`, `/<username>/cv.pdf`, `/<username>/edit`, and `/<username>/chat` | Existing portfolio publication, ownership or assistant rules, according to the route.                                     |
| Existing profile alias | Previous eligible username paths                                                | Existing portfolio lookup and canonical redirect. Site handle claims use a separate registry.                             |

Use stable UUIDs for site, page, section and release relationships. Normalize handles and slugs to lowercase, and accept ASCII letters, digits and single hyphens between components. For the pilot, use 3 to 50 characters for site handles and 1 to 64 for authored page slugs. Reject empty or invalid identifiers. The release manifest uses a distinct root entry for the homepage. Own handle uniqueness globally in the site namespace and slug uniqueness within each site. Apply the same normalized key in the validator, route lookup and database constraint. Reserve exact system names in the namespace where those names are used, and check public route and alias claims together before publishing. Keep site handles fixed during the pilot. Internal links use stable page IDs, which resolve against the selected release.

Keep `/s` itself unclaimed by the generic router. The checked-in app has no top-level `app/s` route. Both the [portfolio username schema](../../packages/lib/src/schemas/profile/username.ts) and the [database username constraint](../../supabase/migrations/20261028172419_cv_usernames.sql) require at least three characters. Normal publication copies a validated profile username, and the [alias trigger](../../supabase/migrations/20261103140000_retained_username_aliases.sql) retains a former published username. Existing supported create and rename paths therefore cannot allocate `s`. The snapshot and alias tables use separate columns, so repository inspection cannot establish the contents of a hosted database.

Before enabling public routes in a hosted environment, verify that `s` has no exact claim in draft profiles, website snapshots, CV snapshots or retained aliases. Inspect only existence, using the approved read access for each table. Exercise a regular legacy username and a retained alias alongside the generic Home and About routes in preview. Any unexpected historical claim blocks rollout of the prefix until its legacy paths are preserved or a different prefix is chosen.

A slug rename takes effect on the next release. Keep eligible old slugs as same-site aliases to page IDs, resolving directly to the latest canonical path. A withdrawn destination or site produces a public miss, including its aliases. Treat active routes and retained aliases as competing claims in a single site namespace. Retain alias claims during the pilot and defer cleanup policy until usage is measured. Hold one canonical URL when a former secondary page becomes Home.

## Ownership and persistence

- The site has one authenticated account owner during the pilot. The server derives ownership from the verified session. Page, section, asset and release lookups must include site scope. Use database foreign keys and RLS to prevent cross-site ownership and reference mismatches. Implement and test actual policy behavior in PFG-004.
- Keep handles, slugs, identity, owner, lifecycle flags, revisions and the active release pointer in relational columns. Store validated, versioned JSONB separately for site settings, page documents and page-owned section documents. Give each document type an explicit schema version. Upgrade supported old formats at the read boundary and reject unsupported versions before writes or release publication.
- A page revision captures its exact placements and section documents. Save atomically with the expected draft revision. Use one shared draft operation boundary for the editor, future imports and assistant proposals. Keep publication artifacts separately scoped from editable records.
- Use provisional capacity of one active site and five active pages for Free, and three sites and 50 pages per site for Premium. Home counts as a page. Active drafts and public pages count. Withdrawing a page leaves its active draft counted. Archiving frees its slot after its live route has been withdrawn, and archiving Home requires a replacement. Keep history and allow restore only after a fresh quota check.
- Reserve hypothetical media allowances of 100 MB and 2 GB for the respective tiers pending an asset-heavy benchmark. Count pending asset reservations and all retained variants. Enforce allocation in the same transaction, lock the account before the site, and use the same limits for create, import, duplicate and restore. When a subscription shrinks, keep existing live routes and drafts accessible and block additions above the new capacity.

## Release lifecycle

1. Owner preview verifies access to the requested site, reads a specific draft and uses private, no-store, no-index responses. Draft saves advance revisions while visitors continue to read the active release.
2. Review identifies the selected page and settings revisions, route claims and approved assets. Publish rechecks owner, trusted review state, exact revisions, capacity and route availability. Store immutable page projections and a route manifest, then swap the active release pointer in the same transaction. Retries use an idempotency key. A concurrent publish, draft update or withdrawal changes the expected state and requires a fresh review.
3. Anonymous lookup resolves a handle and pathname through the current pointer, then reads exactly the matching public projection. Metadata, navigation, sitemap, redirects and media delivery resolve against that same release. Start without shared caching. Prove invalidation across these surfaces before enabling shared caches.
4. Withdrawal clears the active release pointer or publishes a release that omits the withdrawn page. Preserve history. An explicit restore revalidates current owner, route rights, quotas and asset eligibility before swapping the pointer to a valid earlier release or creating a corrected release. A failed transaction preserves the existing pointer. Keep application rollback separate from content restore.
5. Keep uploaded drafts private. Publish only approved, same-site asset renditions through a delivery path that checks the active public release before serving them. Keep object keys and draft metadata internal. Validate uploads, strip unnecessary metadata, cap dimensions, and test orphan cleanup and retention on disposable data. A previously downloaded copy is outside the service's withdrawal boundary.

## Local measurements

Run the prototype from the repository root.

```sh
node tools/test/fixtures/pageforge-release-sizing.mjs
```

The fixture publishes Home and About, then repeats with 50 pages containing eight sections each. It records the compact JSON byte size of the manifest and projected pages and the total allocated bytes of the fixture's five PostgreSQL relations including indexes and TOAST. Lookup measures the elapsed time of one SQL query through a site's active release pointer, including PGlite result decoding. The sample uses 25 warmup queries and 200 measured lookups per case.

| Pages | Sections | Manifest bytes | Projected pages bytes | Largest page bytes | Allocated relation bytes | Median lookup | p95 lookup |
| ----- | -------- | -------------- | --------------------- | ------------------ | ------------------------ | ------------- | ---------- |
| 2     | 16       | 109            | 8,383                 | 4,200              | 212,992                  | 0.543 ms      | 1.768 ms   |
| 50    | 400      | 1,727          | 219,396               | 4,402              | 663,552                  | 0.482 ms      | 1.302 ms   |

These are local in-memory PGlite results using generated text and asset references. They inform the proposed split between route metadata and per-page projections. Asset binaries, release history, RLS execution and network, rendering and cache latency need separate measurements. Keep the 50-page ceiling provisional until the production-shaped benchmark in preview measures a media-heavy site, retained revisions and concurrent publication.

The prototype checks both page routes, isolation from draft edits, rejection of a foreign release reference, transactional rollback, withdrawal and restore. Legacy username, alias and publication tests cover the current portfolio contract. PFG-003 owns the final document shapes, PFG-004 owns database enforcement, and PFG-009 and PFG-010 own hosted publication and withdrawal checks.
