# Mezatonline repository decision

**Status:** Separate repo and Supabase project approved · November 21, 2026

See [PRD](01-PRD.md) · [Technical architecture](05-TECHNICAL-ARCHITECTURE.md)

## Decision

Mezatonline uses a **dedicated private GitHub repository and a separate Supabase development project**. The first release is a single Next.js application at the repository root. Membership, catalog, auction, operations, and sale logic live in focused modules under `app/` and workspace packages. Selected UI components and theme tokens come from DevHub Showcase. Supabase SSR session handling follows the adapted cookie pattern. The offer engine, marketplace data model, and authorization rules are owned by Mezatonline.

This split keeps development and deployment permissions independent. Mezatonline has its own auth users, migration history, storage buckets, and environment variables. Sharing user accounts with DevHub would require a new product requirement and design.

## DevHub reference (commit `78f094f`)

Review targeted the public `main` branch of `yusufyilmz/devhub-showcase`. Source and configuration were read; production was not verified.

DevHub hosts MyDevStudio, My Fitness Studio, and Storybook in one Turborepo workspace. CI and deploy workflows only classify Studio and Fitness—adding `apps/mezatonline` would not inherit deploy automation. A separate repo needs its own CI and hosting config.

| Piece | DevHub | Mezatonline |
| --- | --- | --- |
| `@mezatonline/ui` | Buttons, inputs, dialogs, badges | Reuse primitives; bid confirmation dialog is a first screen |
| Theme / CSS | `foundation.css`, Tailwind scan across apps | Own palette layer and scan paths for the root app |
| `@shared/config` | Portfolio copy and theme entries | App owns catalog copy, pricing rules, and locale strings |
| Auth pattern | Cookie SSR clients, session refresh | `packages/supabase` + `proxy.ts`; product-specific callbacks and roles |
| Migrations | Shared DevHub history | New schema, RLS, Storage policies, and RPCs under `supabase/migrations` |

DevHub packages are `private: true`. Copy needed sources with commit references, preserve MIT notices, and audit third-party deps. Publishing a shared package is a later option if both repos churn the same components.

## Repo options (summary)

| Criterion | Add `apps/mezatonline` to DevHub     | Separate private repo (chosen)       |
| --------- | ------------------------------------ | ------------------------------------ |
| Setup     | Shared tooling immediately available | Selective port + own CI              |
| Access    | Product code in public DevHub        | Private product boundary             |
| Releases  | Shared changes affect neighbor apps  | Independent versioning               |
| Data      | Still needs separate Supabase/Vercel | Natural home for pilot DB and deploy |

## Target application shape

- **Web:** Single Next.js App Router app; storefront, lot page, buyer account, seller and ops areas (later). Roles enforced server-side.
- **Data:** Dedicated Supabase; RLS on exposed tables; separate storage rules for public images vs seller documents.
- **Offers:** Bids, buy-now, and close in PostgreSQL transactions with row locks, kuruş validation, idempotent request keys, and no direct client writes to bid tables.
- **Close / live UI:** Scheduled open/close from DB time; cron close job; Realtime for public fields after commit.
- **Notifications / payments:** Outbox worker with retries; pilot payments simulated until a provider is validated.

## Post-approval steps

1. **Foundation** — Private repo, Next.js app, Supabase project, CI with typecheck, build, and tests.
2. **Selective DevHub port** — Theme base, button, input, confirm dialog on a test lot screen; verify SSR session, Tailwind scan, mobile layout, keyboard use.
3. **Offer engine tests** — One approved lot, two members; concurrency, buy-now race, close boundary, reserve, retries on real Postgres.
4. **Seller-to-outcome flow** — Application through simulated payment in one browser path (later milestones).
5. **Closed pilot** — Normal auction then a 60-minute private event; gate public launch on compliance and payments validation.
