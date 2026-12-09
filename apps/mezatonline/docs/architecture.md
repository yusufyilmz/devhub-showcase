# Architecture

## When to read

Read this before placing new code, moving a feature between packages, or tracing how the pilot auction flow uses auth, PostgreSQL, and shared packages. Use it for package boundaries, trust boundaries, and which layer owns a rule. Folder-by-folder placement is in [conventions](conventions.md#where-code-goes). This guide does not certify production Supabase or hosting configuration.

Mezatonline is a single **Next.js** application at the repository root in a pnpm workspace. Auction invariants run in **PostgreSQL** (RPCs, row locks, RLS). The current pilot covers one approved lot, bids, buy-now, close, and two test buyers.

## Workspace ownership

| Location | Responsibility |
| --- | --- |
| `apps/mezatonline/app/[locale]` | Localized route entry points, loaders and server actions |
| `apps/mezatonline/app/views`, `app/layout`, `app/components` | Marketplace screens, shells and app-specific UI |
| `apps/mezatonline/app/styles`, `app/theme`, `app/runtime` | Marketplace styles, appearance and browser setup |
| `apps/mezatonline/proxy.ts` | Locale negotiation and session cookie refresh |
| `packages/mezatonline-lib` | Marketplace services, repositories and Supabase client bindings in `src/services`, `src/repositories` and `src/db` |
| `packages/mezatonline-i18n` | `@mezatonline/i18n` locale configuration and marketplace messages |
| `apps/mezatonline/supabase` | Mezatonline local project configuration and migrations |

## System context

The browser reaches the Next.js app. Server routes and actions use `@shared/mezatonline-lib` with the Mezatonline Supabase project. PostgreSQL enforces RLS and auction RPC rules. See [observability](observability.md) for logging and audit boundaries.

## Package dependency view

```mermaid
flowchart TD
  App["Mezatonline routes and views"] --> UI["@shared/ui"]
  App --> Locale["@mezatonline/i18n"]
  App --> Services["Mezatonline lib services"]
  App --> DB["Mezatonline lib session clients"]
  Services --> Repos["Mezatonline lib repositories"]
  Repos --> Supabase["Mezatonline Supabase"]
  DB --> Supabase
```

The workspace provides common auth, environment, runtime, utilities, billing and notification helpers. Check the app routes for which features are mounted. Shared packages must keep app dependencies out of their import graph. See [workspace ownership](../../../docs/architecture.md#workspace-ownership).

## Offer placement flow

```mermaid
flowchart TD
  UI["Auction panel action"] --> Action["Server action or loader"]
  Action --> Pilot{"Confirmed pilot user?"}
  Pilot -->|No| Deny["Reject or redirect"]
  Pilot -->|Yes| Service["Mezatonline lib offer service"]
  Service --> Repo["Mezatonline lib repository"]
  Repo --> RPC["place_auction_offer"]
  RPC --> Quota["Shared Postgres offer quota"]
  Quota --> Lock["Row lock and idempotent key"]
  Lock --> Result{"RPC outcome"}
  Result -->|Reject| ClientErr["Return safe error to UI"]
  Result -->|Accept| State["Updated price / sold state"]
  State --> UI
```

Bids and Buy Now requests reach the same Postgres offer RPC from the server action. The RPC enforces the per-account pilot quota, and the auction engine rejects sellers attempting to bid on or buy their own lots. See the [operator audit guide](observability.md#offer-audit-and-pilot-rate-limit).

## CI and release flow

The [workspace CI](../../../.github/workflows/ci.yml) runs Turbo unit and build tasks across the workspace. Run Mezatonline's database and browser checks separately using the [testing guide](testing.md). The [hosting guide](deployments.md) records the current workflow and the earlier standalone release.

## Routes and trust boundaries

| Route family                | Responsibility               |
| --------------------------- | ---------------------------- |
| `/`                         | Locale negotiation redirect  |
| `/{locale}`                 | Marketplace home             |
| `/{locale}/auctions/{slug}` | Auction detail and bid panel |
| `/{locale}/sign-in`         | E-mail sign-in entry         |

The home route also handles the legacy `?lot=` parameter. Consult the actual route files for loaders, actions, and response contracts. RLS and RPC checks remain necessary even if the UI hides an action.

## Rendering and runtime

The locale root owns the document and theme. The [marketplace layout](marketplace-layout.md) owns navigation, the main landmark, and the footer, with compact shells for sign-in and admin review.

Server components and actions load permitted data. Client components own interactive state for the auction panel and sign-in form. Keep client boundaries narrow and avoid importing server credentials or service-role clients into shared browser code.

`@shared/runtime` provides browser hooks and storage helpers. Marketplace-specific runtime setup lives in the app.

## Persistence and security

Supabase is the database and auth integration. Migrations live under `apps/mezatonline/supabase/migrations`. Use the app's Supabase helpers for local verification. Hosted migrations are a separate operator action.

Pilot users require `app_metadata.mezatonline_pilot: true`. Offer placement uses idempotent request keys and server-side RPCs.

## Product documentation

Engineering docs live under `docs/`. Product docs and the board are on Notion:

- [Mezatonline project](https://app.notion.com/p/Mezatonline-41f31f7bdb5680088a79de7c044be391)
- [Kanban](https://app.notion.com/p/41f31f7bdb56805883b1f3c045dd5e1c?v=41f31f7bdb5680f19f05000c2836d88e)

## DevHub lineage

Mezatonline began as a standalone app using foundations from DevHub Showcase. It now shares the monorepo's tooling and common packages. Its routes, marketplace data access, messages and Supabase project have their own ownership.

## Change strategy

Prefer a vertical change across types, services, repositories, RPCs, and UI instead of introducing a parallel data path. Preserve earlier schema behavior and established package exports. New dependencies require catalog and lockfile changes together. Use [testing](testing.md) to verify the affected boundary and [observability](observability.md) for safe failure signals.
