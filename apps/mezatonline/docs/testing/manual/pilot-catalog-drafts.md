# Pilot catalog drafts

Apply the catalog draft migration to local Supabase. Use two email-confirmed member accounts. At least one should have no seller application.

1. Open **Profile**, then **Seller listings** (`/account/items`). Enter a title and description. Under **Antiques & Collectibles**, choose **Historic coins and medals** and check for **Documentation required**. Confirm that archaeological material is absent from the selector and listed in the public policy.
2. Choose **Electronics**, then **Phones**, and check for **Standard review**. Change the category to **Home & Living** and verify the subcategory and review label reset. Choose **Furniture**, save, and reload. Verify the classification and review label persist.
3. Upload two JPEG, PNG, or WebP photos. Each file may be up to 3 MiB. Confirm the progress text names the file, both previews persist after reload, and the first photo is labeled **Cover**. Move another photo to the cover, move one later, then remove one and confirm the other remains. A file over 3 MiB is named in the error and is not uploaded.
4. With no saved items, confirm the empty inventory explains the next step and offers **New draft**. With many items, confirm every card shows its status and next action in words on a narrow screen and in the scrolling list on a wide screen. **Approved**, **Changes requested**, and **Rejected** each include a written explanation. Approval is not an authenticity guarantee, a requested change is not a rejection, and a rejection cannot be sent to auction.
5. Open the draft URL in a different account. Verify the draft is unavailable. Item photos stay in private storage and use short-lived signed previews for the owner. The inventory page says those previews use a private link.
6. Submit the saved draft for review. After approval, reopen its detail and verify the stored category, subcategory, review requirement, and history are visible. Editing and photo changes are available only for drafts and listings with changes requested.
7. Open **Browse auctions**. Filter by **Antiques & Collectibles**, then by **Clocks and watches**, and verify the pilot clock appears in both results. Switching to **Electronics** should clear the subcategory selection.
8. Check `/account/items` at about 360px, 768px, and 1280px in light and dark. The list stacks under the editor on a narrow screen and sits beside it on a wide screen. Status remains readable without color. Playwright visual projects already capture this signed-in route in `tests/visual/pilot-pages.spec.mjs`.

For the browser regression suite, build the app and run the following with a local Supabase admin test key in `.env.local`.

```sh
node --env-file=.env.local ./node_modules/@playwright/test/cli.js test pilot-catalog
```

## Inventory visibility

1. Open a standard-category draft in the owner inventory. Publish it, then open its item link from the published personal storefront in a separate browser session.
2. Confirm a draft in a documentation-required category offers review before it can be published. Hide a public item and verify its detail URL becomes unavailable to visitors.
3. Archive an ordinary item. Verify its original ID remains in the owner inventory and its public detail is unavailable. Restore it privately before editing again.
