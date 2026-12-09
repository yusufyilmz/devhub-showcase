# Mezatonline — Epics, Features and Initial Backlog

> **Live status:** Use the [Notion board](https://app.notion.com/p/41f31f7bdb56805883b1f3c045dd5e1c?v=41f31f7bdb5680f19f05000c2836d88e). This historical checklist is not a current task-state snapshot. See [PRD v1.0 proposal](01-PRD.md) and [P0 acceptance/release matrix](12-MVP-ACCEPTANCE-MATRIX.md) for current requirements, coverage and launch blockers. **New P0 dependencies (2026-11-23):** MT-041 member/store schema migration; MT-042 username route; MT-043 owner theme/layout editor; MT-044 universal inventory; MT-045 auction submissions; MT-046 approved global auction feed; MT-047 item likes and profile following; MT-048 unified navigation; MT-049 moderation and risk checks; MT-050 genuine order-backed ratings; MT-051 dynamic 20-sales/4.5-stars/10-reviews verification; MT-052 trusted fast-track; MT-053 badge UI. Keep prior completed cards as historical; details are in Notion and canonical docs. See [canonical member model](10-UNIFIED-MEMBER-MARKETPLACE-MODEL.md) and [seller verification policy](11-SELLER-REPUTATION-AND-VERIFICATION.md).

**Priority:** P0 = critical for MVP; P1 = pilot or following release; P2 = future. **Status:** `Todo` / `In progress` / `Review` / `Done` / `Blocked`.

## Epic 01 — Foundation & Design System

- [x] **MT-001 [P0]** Independent `mezatonline` repository, CI/CD, and environment variable template. See the [deployment record](../deployments.md#first-production-deployment).
- [x] **MT-002 [P0]** Review usage and dependencies of DevHub Showcase UI, theme, auth and Supabase packages. See the [dependency review](devhub-dependency-review.md).
- [x] **MT-003 [P0]** Light/Dark/System and multi-palette design token infrastructure; local persistence. CI covers startup restoration before hydration.
- [x] **MT-004 [P0]** Mobile-first layout, navbar, typography, buttons, cards, dialogs and form components. See [pilot navigation](../testing/manual/pilot-navigation.md).
- [x] **MT-005 [P0]** WCAG-focused accessibility and Playwright visual tests. See [pilot accessibility and layout](../testing/manual/pilot-accessibility.md).

## Epic 02 — Identity & Profiles

- [x] **MT-006 [P0]** Email/Google sign-in, email verification and session handling. See [pilot sign-in setup](../testing/manual/pilot-sign-in.md).
- [x] **MT-007 [P0]** User profiles and privacy preferences. See [pilot profiles](../testing/manual/pilot-profile.md).
- [x] **MT-008 [P0]** Seller/business application form and verification status. See [pilot seller applications](../testing/manual/pilot-seller-application.md).
- [x] **MT-009 [P0]** Role-based authorization and admin/moderator scopes. See [pilot administration](../testing/manual/pilot-roles.md).

## Epic 03 — Catalog & Showroom

- [x] **MT-010 [P0]** Category and allowed-item policy. See the [pilot listing policy](listing-policy.md).
- [x] **MT-011 [P0]** Create/edit items and upload multiple images. See [pilot catalog drafts](../testing/manual/pilot-catalog-drafts.md).
- [x] **MT-012 [P0]** Item approval/rejection/changes-requested workflow. See [pilot catalog review](../testing/manual/pilot-catalog-review.md).
- [x] **MT-013 [P0]** Categories, search, filters and sorting.
- [ ] **MT-014 [P0]** Seller showrooms and trust indicators.
- [ ] **MT-015 [P1]** Favorites and seller following.

## Epic 04 — Auction Engine

- [ ] **MT-016 [P0]** Auction state machine and explicit bidding rules.
- [ ] **MT-017 [P0]** Transaction-safe bid acceptance endpoint.
- [ ] **MT-018 [P0]** Realtime bid broadcasts and latest-state synchronization.
- [ ] **MT-019 [P0]** Scheduled opening/closing and idempotent settlement.
- [ ] **MT-020 [P0]** Last-minute extensions and countdown based on server time.
- [ ] **MT-021 [P0]** Reserve price and Buy Now semantics.
- [ ] **MT-022 [P0]** Audit logs, rate limits and prohibition on self-bidding.
- [ ] **MT-023 [P0]** Concurrent bidding and race-condition tests.
- [ ] **MT-024 [P1]** Automatic proxy bidding / maximum bids.

## Epic 05 — Transaction & Fulfillment

- [ ] **MT-025 [P0]** Order state machine and winner payment flow.
- [ ] **MT-026 [P0]** Marketplace payment provider and duplicate webhook protection.
- [ ] **MT-027 [P0]** Commission, shipping and tax breakdowns.
- [ ] **MT-028 [P0]** Shipping/delivery and support/dispute workflows.

## Epic 06 — Notifications & Events

- [ ] **MT-029 [P0]** Outbid, auction-won and order email templates.
- [ ] **MT-030 [P1]** Web push, user preferences and opt-in/opt-out.
- [ ] **MT-031 [P1]** Planning premium 60-minute auctions.
- [ ] **MT-032 [P1]** Event following and start/end notifications.

## Epic 07 — Admin, Trust & Operations

- [ ] **MT-033 [P0]** Seller and item moderation dashboard.
- [ ] **MT-034 [P0]** Suspicious bidding and transaction investigation.
- [ ] **MT-035 [P0]** Legal notices, category restrictions and KVKK workflows.
- [ ] **MT-036 [P0]** Observability, alerting and recovery runbook.

## Epic 08 — Pilot & Growth

- [ ] **MT-037 [P0]** Pilot seller interviews and item onboarding.
- [ ] **MT-038 [P0]** Private beta invitations, analytics and KPI tracking.
- [ ] **MT-039 [P1]** Premium event measurement and user research.
- [ ] **MT-040 [P2]** B2B auction-house SaaS discovery.

## Example acceptance criteria

**MT-017:** Bid validation happens inside a database transaction; there is a single winner under race conditions; duplicate requests return the same result or are rejected safely; an audit entry is created.

**MT-019:** An auction is finalized only once; repeated jobs do not generate duplicate orders; post-close bids are rejected.

**MT-012:** Only `approved` items can be published; admins requesting changes can leave explanatory notes; all status transitions are tracked.

**MT-003:** Users can choose among three example brand palettes; Light/Dark/System is saved separately; there is no visible theme flash between SSR and CSR.
