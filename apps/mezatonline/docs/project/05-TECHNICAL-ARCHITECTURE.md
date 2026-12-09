# Mezatonline — Technical Architecture (Proposal)

> **Architecture amendment (2026-11-23):** `auth.users` to `profiles` (unique username) to one personal store. Existing seller applications and multi-store relations are migration legacy, not the eligibility gate for ordinary inventory. Separate member-owned catalog records, auction submission approval and authoritative `auction_private.auctions`. Order-linked reviews and reputation aggregate are server-controlled with a versioned policy requiring 20 eligible completed sales, >=4.5 average eligible stars, >=10 verified-purchase reviews, good standing. Auction fast-track requires atomic current status plus item-specific safety screening. See [canonical member model](10-UNIFIED-MEMBER-MARKETPLACE-MODEL.md) and [seller verification policy](11-SELLER-REPUTATION-AND-VERIFICATION.md).
>
> **Decision status:** Initial proposal for review. The DevHub Showcase codebase has not been inspected live for this document; package names and the sharing approach will be finalized after technical discovery.

## 1. Repository decision

**Recommended:** A new, independent `mezatonline` repository. Reuse suitable ideas and appropriately licensed internal packages from DevHub Showcase; do not add the commercial marketplace directly to the existing personal-app monorepo.

**Why:** Separate security boundaries, production deployments and secrets, partners, code ownership, release schedules and product lifecycles.

**Trade-off:** Some initial duplication in UI/theme tooling. Once genuinely shared, stable packages mature after the first migration, extract them as versioned shared packages.

## 2. Initial stack

| Layer | Preference | Note |
| --- | --- | --- |
| Web | Next.js + React + TypeScript | Responsive, App Router |
| UI | Tailwind, existing DevHub patterns, UI kit | Avoid unnecessary new systems |
| Data | Supabase PostgreSQL | Separate project and schema |
| Auth | Supabase Auth | Email, Google, RLS |
| Files | Supabase Storage | Signed access and validation |
| Realtime | Supabase Realtime | Delivers UI events; does not decide outcomes |
| Business logic | Modular TypeScript domain + server API | Auctions, catalog, payments, identity |
| Job queue | Durable queue + worker | Closing, notifications, retries |
| Payments | Licensed Turkish marketplace provider | Subject to contractual terms |
| Deployment | Vercel web + separate worker environment | Consider serverless time limits |
| Tests | Vitest + Playwright + DB integration tests | Auction concurrency tests are critical |

## 3. Proposed package tree

```text
mezatonline/
  apps/
    web/                 # marketplace, auth, profile, seller UI
    admin/               # separate UI or initially a web route
    worker/              # jobs and settlement processes
  packages/
    ui/                  # themes and shared UI components
    domain/              # typed domain contracts and rules
    database/            # migrations, queries, types, RLS
    notifications/       # templates and notification service
    config/              # lint, tsconfig, build config
  docs/
    prd.md
    architecture.md
    adr/
```

A modular monolith in one repository is sufficient. There is no need to make every component a separate microservice from day one.

## 4. Domain concepts

- **User / Profile:** General user data, preferences, follows.
- **Seller / SellerVerification:** Seller identity, business verification and approval.
- **Product / ProductMedia / ProvenanceDocument:** Item and document management.
- **Auction / AuctionEvent:** Item auctions and special event scheduling.
- **Bid:** Immutable bid record, actor, amount, timestamp.
- **AuctionResult:** Closing outcome and winner determination.
- **Order / Payment / Payout / Shipment / Dispute:** Financial and operational processes.
- **NotificationSubscription / Delivery:** Events and communication preferences.
- **AuditEvent:** Critical administrative and transaction actions.

## 5. Auction engine consistency

Proposed server flow:

1. HTTP API validates user identity, eligibility and request idempotency.
2. Start a transaction and lock the relevant auction row or apply an equivalent atomic check.
3. Is the auction `live`? Is it still open according to server time? Is the user bidding on their own item? Does the amount satisfy the minimum?
4. Write the bid to the database, update the snapshot and apply last-minute extension if necessary.
5. After commit, emit an outbox event triggering realtime and notification workflows.
6. Worker finalizes atomically and idempotently. First resolve races between bid acceptance and finalization.

**Note:** Realtime subscriptions are presentational only and cannot override server decisions. Clients must reload the latest state from the API after reconnecting.

## 6. MVP security checklist

- [ ] Table-level Row Level Security and RBAC.
- [ ] AuthN/AuthZ checks also run at the API layer.
- [ ] Rate limiting and anomaly detection against abuse, bid spam and bots.
- [ ] Seller KYC documents are not stored in public buckets.
- [ ] Idempotency keys and webhook signature verification.
- [ ] Reasons and audit logs for critical admin actions.
- [ ] Backup, retention, deletion and export processes.
- [ ] Payment secrets and personal data are not written to observability logs.

## 7. Initial technical spikes

1. Inspect the existing DevHub Showcase `packages/` and theme/auth setup.
2. Supabase/Postgres auction locking and concurrent-bid PoC.
3. Choose the most appropriate background worker host.
4. Examine Supabase Realtime reconnect/replay behavior.
5. Evaluate marketplace/payout capabilities of the selected Turkish payment provider.
6. Item images: resizing, signed upload and CDN costs.
