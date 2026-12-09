# Mezatonline — Project Hub

> The product is a universal member-to-member marketplace: one account automatically owns one personal storefront at `/{username}`; buying and selling use the same account. Ordinary inventory does not require a seller application. Auction submissions need admin review unless the seller qualifies for earned reputation verification. Current thresholds: **20 eligible completed sales, 4.5/5 unrounded eligible average stars, 10 verified-purchase reviews**, all required, plus good standing. Mandatory category, fraud and legal checks always apply. See [canonical member model](10-UNIFIED-MEMBER-MARKETPLACE-MODEL.md) and [seller verification policy](11-SELLER-REPUTATION-AND-VERIFICATION.md).
>
> **Status:** Discovery / PRD v0.2  
> **Market:** Türkiye  
> **Product type:** Curated online auction and collectibles marketplace  
> **Date:** November 21, 2026

## Vision

**Mezatonline** brings individual sellers, professional auction houses, and collectors together through a secure, modern, transparent auction experience for antiques, art, and collectibles.

**Product principle:** Simple discovery, exciting bidding, trustworthy transactions.

## Project documents

| Document | Purpose | Status |
| --- | --- | --- |
| 01 — PRD | Users, scope, workflows, requirements, acceptance criteria | Draft |
| 02 — Vision and Business Model | Positioning, differentiation, revenue models, pilot hypotheses | Draft |
| 03 — Roadmap | Phases, deliverables, exit criteria | Draft |
| 04 — Epics and Backlog | Epic/feature/task priorities and acceptance criteria | Initial draft |
| 05 — Technical Architecture | Modular design, data model, bid consistency, infrastructure | Proposal |
| 06 — UI and Design System | Visual principles, screens, theme options | Design decision pending |
| 07 — Trust and Compliance | Compliance, moderation, payments, fraud risks | Legal review required |
| 08 — Decision Log | Agreed and pending product/technical decisions | Active |
| 09 — Pilot and Success Metrics | Pilot plan, KPIs, learning goals | Proposal |

## Recommended first tasks

- [ ] Interview 5–10 sellers through your brother's network; understand needs, commissions, and processes
- [ ] Define scope with legal counsel for auction types and prohibited/restricted product categories
- [ ] Decide product rules for bidding, payment, and delivery
- [ ] Upgrade PRD to v1.0
- [ ] Define identity and core domain models
- [ ] Technically review existing DevHub Showcase UI/theme/auth packages
- [ ] Create a new repository and separate Supabase project
- [ ] Finalize design theme and five core pages
- [ ] Identify initial closed-pilot sellers

## Working rules

1. Prices and durations in these documents are **examples**, not final commercial policies.
2. Open product decisions are tracked in `08 — Decision Log`.
3. The server is the ultimate authority for all auction and payment operations.
4. Live prices, bid counts, or sales figures must never be presented to users as though test data were real.
5. Technical setup decisions become final only after the existing repository has actually been inspected.

## Notion

The working project docs are on [Notion](https://app.notion.com/p/Mezatonline-41f31f7bdb5680088a79de7c044be391). The board is the [kanban](https://app.notion.com/p/41f31f7bdb56805883b1f3c045dd5e1c?v=41f31f7bdb5680f19f05000c2836d88e).
