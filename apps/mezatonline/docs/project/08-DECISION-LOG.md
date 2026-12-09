# Mezatonline — Decision Log

> **ADR-016 (decided 2026-11-23):** universal buyer/seller member profile plus personal store at `/{username}`, superseding mandatory seller application/multi-store model. **ADR-017 (decided 2026-11-23):** order-backed 1–5 star seller reviews, continuously evaluated earned verification requiring 20 eligible completed sales AND >=4.5/5 average eligible stars AND >=10 verified-purchase reviews AND good standing. Verified members can skip routine manual approval for eligible auction submissions only, with all fraud, category and legal screening retained. See [canonical member model](10-UNIFIED-MEMBER-MARKETPLACE-MODEL.md) and [seller verification policy](11-SELLER-REPUTATION-AND-VERIFICATION.md).

| ID | Topic | Status | Rationale / Note |
| --- | --- | --- | --- |
| ADR-001 | Hybrid curated seller model | **Superseded** | Anyone can apply; publish after verification/approval |
| ADR-002 | Mobile-friendly web-first | **Decided** | Early validation and low operating cost |
| ADR-003 | Showroom + profile + auction + special events | **Amended** | Product backbone |
| ADR-004 | 60-minute premium events | **Principle agreed** | MVP versus P1 timing to be finalized |
| ADR-005 | Reuse from DevHub Showcase | **Proposed** | Actual repository review required |
| ADR-006 | Separate GitHub repository for Mezatonline | **Proposed** | Commercial product and security boundary |
| ADR-007 | Separate Supabase project | **Proposed** | Isolation of identity, database and secrets |
| ADR-008 | Multiple colors + Light/Dark/System | **Decided** | MyDevStudio-style personalization |
| ADR-009 | Default brand theme | **Open** | Royal Indigo, Emerald, Burgundy, etc. require design testing |
| ADR-010 | Antique category permissions | **Open / critical** | Legal review and item verification |
| ADR-011 | Commission rate | **Open** | Seller interviews and unit economics |
| ADR-012 | Reserve / Buy Now semantics | **Open** | Finalize product rules |
| ADR-013 | Anti-sniping | **Decided** | Extend to two minutes after the bid, capped at ten minutes past the original cutoff |
| ADR-014 | Payment provider | **Open / critical** | Turkish marketplace compliance |
| ADR-015 | Privacy of won items in profiles | **Decided** | Private by default; optional sharing |

| ADR-016 | Unified member profile/store model | **Decided** | One account can buy and sell; personal store at `/{username}`; auction submissions distinct from inventory |\n| ADR-017 | Earned seller reputation and trusted auction submission | **Decided** | 20 eligible sales, >=4.5 eligible average stars, >=10 verified-purchase reviews, good standing; mandatory risk/category/legal controls |\n\n## New decision template

**ID:** ADR-XXX  
**Title:** ...  
**Status:** Proposed / Decided / Superseded / Cancelled  
**Options:** ...  
**Decision:** ...  
**Why:** ...  
**Trade-offs:** ...  
**Date and decision-maker:** ...

## Open product questions

1. Is phone verification mandatory for bidding?
2. Does Buy Now disappear after the first bid?
3. Is the reserve amount completely secret, or is “reserve not met” shown?
4. Will proxy/maximum bidding be in the first pilot?
5. Does the seller, buyer, or both pay transaction commissions?
6. Are live events announced to all members or only followers?
7. How are bid order and seller penalties handled when a winner fails to pay?
8. Which categories launch first, and which items will never be accepted?
