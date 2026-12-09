# Cross-page visual, accessibility and performance sign-off

Review gate for [MT-102](https://app.notion.com/p/42131f7bdb568122b2e6c41cb59f814e). It records a comparison against committed budgets and captures screenshots. It does not claim a measured pixel-diff pass until a Playwright run on the CI browser image stores those screenshots. See the [testing guide](../../testing.md) and [pilot accessibility](pilot-accessibility.md).

## What the automated gate compares

`tests/playwright/visual-sign-off.mjs` is the inventory. The unit test fails if a route `page.tsx` is missing from it.

| Check | Comparison |
| --- | --- |
| Viewports | Projects at 320 px, 768 px and 1280 px, light and dark. The homepage fixture also uses 360, 390, 768, 1280 and 1536. |
| Palette | Full palette sweep stays in the theme visual spec. This gate samples Emerald + Champagne Gold and Royal Indigo + Gold on the hero. |
| Contrast | WCAG relative luminance of the rendered pixels behind the text, including translucent foregrounds. Large text uses 3:1. Other text uses 4.5:1. |
| Copy overlap | Hero title, description, actions and trust notes must sit inside the photo frame, clear of each other and of the five category cards. |
| Busy photo | The patch behind hero text fails when its luminance variance is above 0.05. |
| Motion | `prefers-reduced-motion: reduce` is on. Category-card transitions are `0s`. A visible carousel must move on the next control. |
| Console | Hydration mismatches fail every visit. Other console errors fail ready and text states. |
| CLS | At or below 0.1 passes. Above 0.1 and at or below 0.25 is review. Above 0.25 fails. Load time is attached for comparison and is not a cross-machine budget. |
| Loading | There is no route `loading.tsx`. A visit fails when `aria-busy` is still true after load. |

Screenshots and a JSON report (contrast, CLS, load time) are written under `test-results/` for each ready surface. Masked times use the same swatch as the existing visual captures.

## Route review matrix

| Surface | Audience | Automated states | Manual gap |
| --- | --- | --- | --- |
| `home` | guest | success, including `?lot=clock` | Seeded open auctions keep the home featured block populated. |
| `auctions` | guest | success, empty filters, invalid price | None |
| `auction-detail` | guest | seeded `clock` lot, unknown slug | None |
| `catalog` | guest | success, invalid price | Catalog load failure needs an unavailable database, separate from an invalid price. |
| `listing-policy` | guest | success | None |
| `sign-in` | guest | success | None |
| `profile` | guest, member | guest redirect, member form | None |
| `member-store` | guest | seeded `pilot1_c5a5ab`, unknown username | None |
| `store-edit` | guest | denial for a non-owner | The owner editor needs that member's own username. |
| `member-item` | guest | seeded public item | None |
| `seller-application` | guest, member | guest redirect, member form | None |
| `business-verification` | guest, member | guest redirect, member form | None |
| `account-items` | guest, member | guest redirect, member empty inventory | None |
| `account-auctions` | guest, member | guest redirect, member page | None |
| `account-order` | guest, member | guest redirect, member unknown order | A completed order page needs that member's own order. |
| `seller-items` | guest, member | guest redirect, member redirect to account items | None |
| `store-alias` | guest | unknown legacy slug | A legacy store alias redirect needs a public auction store slug. |
| `seller-review` | guest, member, admin | guest redirect, member denial, admin queue | None |
| `item-review` | guest, member, admin | guest redirect, member denial, admin queue | None |
| `auction-submissions` | guest, member, admin | guest denial, member denial, admin queue | None |
| `investigations` | guest, member, admin | guest redirect, member denial, admin lookup | None |

English runs in every visual project. Turkish runs on `desktop-light` for the full walk, and on both desktop color schemes for the hero fixture. The long-translation fixture replaces the English hero title, punchline and description with a longer string and repeats the fit, overlap and contrast checks.

## Commands

```sh
pnpm --filter mezatonline test:unit tests/playwright/visual-sign-off.test.mjs
pnpm --filter mezatonline test:visual
```

`pnpm --filter mezatonline test:visual` runs the mobile, tablet and desktop projects and does not start the E2E project. When you run the full app Playwright suite, E2E runs before the visual projects. Browser evidence needs the [pilot accessibility setup](pilot-accessibility.md): a built app, local Supabase, Chromium and `MEZATONLINE_TEST_SUPABASE_ADMIN_KEY`.

## Homepage hero fixture

The fixture in `tests/visual/homepage-hero.spec.mjs` checks the current light-photo hero:

- Title, description, both actions, trust microcopy and five category cards are visible.
- Copy does not overlap and does not sit on a high-variance patch of the photograph.
- Mint title, caption and secondary action are measured against the pixels behind them in light, dark, Emerald and Indigo.
- The photo fills the hero frame. The page does not scroll horizontally.
- Category captions stay inside their cards and meet the contrast minimum.
- Reduced motion keeps category transitions instant and leaves no running hero animation.

## Sign-off checklist

Leave these unchecked until the named evidence exists. A green unit test does not check them.

- [ ] `pnpm --filter mezatonline test:visual` completed and relevant evidence from `apps/mezatonline/test-results/` was recorded
- [ ] Screenshot artifacts compared for each surface at 320, 768 and 1280 in light and dark
- [ ] Homepage artifacts compared at 360, 390, 768, 1280 and 1536 for EN, TR and the long translation
- [ ] Emerald and Indigo hero artifacts reviewed against the photo, not only the page background token
- [ ] CLS attachments at or below 0.25, with anything above 0.1 called out in review
- [ ] Keyboard skip link, focus outline and mobile or desktop navigation confirmed in the failing trace or the passing log
- [ ] Manual gaps in the route matrix checked by hand when that state is in scope
- [ ] No claim of a pixel-diff baseline until Linux screenshots are committed or stored as the comparison set

Product-owner, legal and hosted-release sign-off stay outside this gate.
