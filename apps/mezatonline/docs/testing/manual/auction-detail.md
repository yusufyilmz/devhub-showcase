# Auction detail

Use a local Supabase environment with migrations applied and a published auction linked to an approved catalog item from a verified seller.

1. Open the auction from a featured card on the home page and from the catalog. Check the title, seller name, price and status in English and Turkish.
2. Follow the parent and child links in the breadcrumb. Check that the catalog selects the corresponding filters.
3. Check a scheduled, open, closing, sold and unsold lot. Confirm that only open lots offer bidding. Check the empty history on a new lot and confirm that a successful bid refreshes the price and history.
4. Open an active lot as a guest and follow the sign-in link. Sign in as an eligible pilot buyer, confirm a bid with the keyboard, and check the minimum-bid error and focus return. On a separate lot that offers Buy Now, confirm that its price and order outcome are displayed.
5. Repeat on a narrow mobile viewport and check that the details, price and controls fit without horizontal scrolling. With several photos, use the previous, next, and thumbnail controls by keyboard and by touch, and confirm the pressed thumbnail matches the large photo. With no photos, confirm the empty frame and that no category picture is shown as the lot. Featured cards use the same empty treatment instead of category art.

## Realtime refresh

Sign in on two browser profiles and open the same lot. Place a bid in one profile and check the other profile shows the new minimum. Take the second profile offline, place another bid, then reconnect it. Verify it catches up to the server and can place the next bid. Close the lot and check both profiles show the same outcome. Signed-out viewers and clients awaiting a connection refresh by polling.

## Offer abuse controls

1. As the seller of an open lot, confirm a bid and try Buy Now. Check that both offers are rejected and the lot stays open.
2. Use the database acceptance test to send concurrent attempts for one synthetic pilot account across two lots. Check that it reaches one shared quota and that another account can still place a bid.
3. Use the [operator audit query](../../observability.md#offer-audit-and-pilot-rate-limit) to find the accepted bid and self-offer denials. Query by the throttled account UUID to confirm only one rate-limit event for the window.
