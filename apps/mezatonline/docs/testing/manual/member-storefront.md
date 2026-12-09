# Member storefront

1. Sign in to the local pilot and choose an unused username in profile settings. Verify that a system name such as `catalog` is rejected.
2. Follow **My storefront**. A private storefront is visible only to its owner. Open the same URL in a private browser window and check for a 404.
3. With a published storefront fixture, verify the account biography and approved listings. Only the owner should see the account settings link. Check that the Turkish and English links point to the same member.
4. Open an uppercase variant and a published legacy store alias. Both should resolve to the localized lowercase username when the personal storefront is public. Change the username in profile settings. The current username becomes the canonical path and a published legacy store alias follows it.
5. Open the page at narrow mobile and desktop widths. Tab through the header and any auction links. Confirm that private drafts never appear in the visitor view.
6. Open a visible item. Photos lead the page, with a text fallback when none are saved. Category and description come from the saved item. The auction action appears only when a published auction is open, and the page does not call the item approved. A private or missing item stays a 404 for visitors and does not confirm that a private listing exists. Tab to the photo control and open the gallery with the keyboard. Check the layout near 360px, 768px, and 1280px in light and dark.

## Storefront editor

1. Open **Edit storefront**. Confirm the form is grouped into identity, cover and media, and accent and layout, with a storefront preview that uses the same cover, inventory and theme as the visitor page. Set a biography, theme, accent, inventory layout, and optional HTTPS cover and gallery images. A non-HTTPS image stays out of the preview.
2. Choose **Preview draft**. Verify the saved preview matches the visitor storefront at mobile and desktop widths and remains private in a separate browser session. A published storefront keeps showing the previous design to visitors until the draft is published.
3. Publish the storefront. Change the viewer’s account theme and verify that the published storefront keeps the owner’s theme.
4. Return to the editor and save a new draft. Verify that signed-out visitors still see the published design. Choose **Unpublish** and check that the visitor gets a 404.
