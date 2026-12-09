# Mezatonline — UI/UX and Theme System

> **Updated UX (2026-11-23):** canonical `/{username}` combines public profile and personal store; owner can edit page/layout/theme and inventory. Visitors see eligible items and can like items, follow/like the member, and bid only on approved auctions. Show purchase-backed rating, eligible completed sales, review count and a Verified Seller icon (20 completed sales, >=4.5 stars, >=10 eligible reviews, good standing). Badge is a seller reputation signal, not item authenticity; do not fabricate scores. Private account dashboard is distinct. See [canonical member model](10-UNIFIED-MEMBER-MARKETPLACE-MODEL.md) and [seller verification policy](11-SELLER-REPUTATION-AND-VERIFICATION.md).

## Design principles

**Minimal, modern auction interface.** Take inspiration from MyDevStudio's clean, component-based, theme-aware approach, but the brand should not feel like a generic SaaS dashboard.

- Item photography is the visual priority; no unnecessary dashboard KPIs on the homepage.
- One primary CTA per page; `Place Bid` on the auction page, and `Buy Now` as a secondary option when available.
- Categories, countdowns and badges appear only in context; avoid four or more competing visual emphases in one area.
- On mobile, prioritize the item, current bid, time remaining and CTA.
- Trust indicators must rely on verified facts; no fabricated metrics or unverified authenticity promises.

## First screens to design

1. **Homepage:** Simple header + hero + active auctions + category discovery + one premium-event prompt.
2. **Seller Showroom:** Seller identity and verification, item tabs, filters and grid.
3. **User Profile:** Bidding history, won items, favorites, sales and privacy settings.
4. **Auction Panel:** Photo gallery, item condition, bid section, time remaining, seller information and detail tabs.
5. **Login / Register:** Email + Google, trust/compliance notices, no unnecessary fields.

## Design tokens

`color.bg`, `color.surface`, `color.text`, `color.muted`, `color.border`, `color.primary`, `color.primaryForeground`, `color.accent`, `color.status.live`, `color.status.won`, `radius.*`, `space.*`, `shadow.*`, `font.body`, `font.display`.

## Theme system

Two **independent** preferences:

- **Appearance:** Light / Dark / System. System follows the OS preference.
- **Color palette:** Users may select the default brand palette or offered alternatives.

Candidates for comparison (no final choice yet):

| Palette      | Example colors                  | Feeling                   |
| ------------ | ------------------------------- | ------------------------- |
| Royal Indigo | `#191333`, `#6336DD`, `#F2C35B` | Bold, premium, energetic  |
| Emerald      | `#102F2B`, `#16735C`, `#D9B978` | Refined collecting, trust |
| Burgundy     | `#451B2A`, `#963D55`, `#E6BC99` | Art-focused, distinctive  |
| Graphite     | `#15171D`, `#424750`, `#A5A8B0` | Minimal, timeless         |
| Copper       | `#35251F`, `#B66A3B`, `#E7B88A` | Warm, item-focused        |
| Aurora       | `#182256`, `#4945EA`, `#9F8BFF` | Modern technology         |

**Open product decision:** Number of final themes and default palette; choose through visual screen comparisons.

## Simple design rules

- Consistent 8px spacing scale.
- Constrained maximum content width on desktop; single column on mobile.
- Seller profiles must not turn into bloated dashboards.
- Hero contains only the primary message and 1–2 CTAs.
- Realtime bid state is communicated through text/color/icons together, not motion alone.
- Time remaining is always evaluated relative to the server timestamp.
- Accessibility: keyboard, focus, contrast, reduced motion, screen-reader labels.

## Visual approval process

Swap palettes on the same homepage layout while keeping hierarchy fixed. Then complete Showroom, Profile, Auction and Login with the chosen tokens. Review mobile and dark-mode screens separately.
