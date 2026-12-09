# MT-016 Pilot auction lifecycle

The database accepts offers through `public.place_auction_offer`. It stores `pending`, `sold`, and `unsold`. Public reads derive the phase of a pending auction from the database clock.

| Public phase | Condition | Allowed actions |
| --- | --- | --- |
| Scheduled | Published and pending, before `starts_at` | Read the lot |
| Open | Published and pending, from `starts_at` to `ends_at` | Read, bid, or use Buy Now when available |
| Closing | Published and pending, at or after `ends_at` | Read the lot while the closing job settles it |
| Sold | Closed with a winning bid or purchased through Buy Now | Read the result. The buyer can read their pilot order |
| Unsold | Closed without a qualifying bid | Read the result |

A direct lot read requires `published`. Catalog discovery additionally requires an approved item belonging to a verified seller and a supported listing category. Unpublished lots are outside the public lifecycle.

## Bid and Buy Now rules

- The database checks the signed-in buyer's confirmed email and pilot membership. Sellers cannot place offers on their own auction.
- The auction row is locked before the server checks time and state. Opening is inclusive and cutoff is exclusive. A request that arrives before cutoff but acquires the lock afterward misses the cutoff.
- The first bid must meet the opening price. Every later bid must meet or exceed the highest accepted bid plus the minimum increment. Offers use integer kuruş.
- Buy Now requires the exact configured price and an auction with zero accepted bids. A successful purchase creates one pilot order and closes the auction as sold in the same transaction.
- Retrying a successful request with the same auction, buyer, request ID, kind, and amount returns its original result, including after settlement. Changing the kind or amount for the same request ID returns a conflict. A fresh request on a settled auction is rejected.

## Settlement and outstanding decisions

The closing job runs every 10 seconds and processes up to 30 due auctions per run. The closing transaction selects the highest accepted bid. If that bid meets the reserve, or the opening price on a lot without a reserve, it creates the winner's order and closes as sold. A lot with no qualifying bid closes as unsold. Calling close again returns the stored result. Public reads omit the reserve, bidder identity, and other buyers' orders.

An accepted bid in the final two minutes moves the cutoff to two minutes after the database accepts it, up to ten minutes past the cutoff that existed before the first extension. Requests that are rejected or replayed leave the deadline alone. The bid and extension commit under the same auction lock, and both signed-in viewers and guests read the resulting deadline from the server. The [product roadmap](01-PRD.md#4-auction-engine-p0) still covers cancellation rules and whether a runner-up can purchase after a failed payment. Its first-bid Buy Now cutoff and hidden reserve are the current behavior. Any change to public reserve signals or Buy Now after the first bid needs a product decision.

## Verification

Run `pnpm run test:db tests/db/auction-db.test.mjs` against local Supabase with the migrations applied. The cases cover public phases, early offers, bids waiting on the auction lock at cutoff, opening and increment boundaries, reserve outcomes, retries, and settlement.

Sources: [auction migration](../../supabase/migrations/20261121125753_auction_pilot.sql), [pilot eligibility](../../supabase/migrations/20261121130521_pilot_buyer_access.sql), [closing schedule](../../supabase/migrations/20261121125918_auction_closing_schedule.sql), and [catalog hierarchy](../../supabase/migrations/20261122230000_catalog_category_hierarchy.sql).
