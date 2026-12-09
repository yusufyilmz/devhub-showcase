# Pilot navigation

Start the local app using [the development setup](../../development.md). The [marketplace layout](../../marketplace-layout.md) describes where the full and compact shells appear.

1. At 320 px, 390 px and desktop width, open the English and Turkish home, auction detail, and listing policy pages. Confirm there is one banner, one main landmark, and one footer. On desktop, use the category links under the search field. On a narrow viewport, open the navigation menu. Follow a category and verify its active state. Check for horizontal scrolling and clipped labels.
2. Tab to the skip link, press Enter, and confirm focus moves to main. Open the category or mobile menu with Enter, move with arrow keys, and press Escape. Confirm focus returns to the trigger. Repeat with reduced motion and forced colors enabled. Use a screen reader to check the landmark and control names.
3. On desktop, type in the header search field and submit. On a narrow viewport, open the search button and submit. Confirm the auction results use the text. Switch languages on page 2 of a filtered catalog and during sign-in from a selected lot. Confirm the query string persists. On mobile, language links are in the navigation menu.
4. Compare a short empty auction search with the long listing policy. Confirm the footer reaches the viewport bottom on the short page and follows the content on the long page. Open a bid dialog and a checkout action and check that the footer stays clear of the controls.
5. Verify guest sign-in and member selling, saved auctions, and sign-out. Check that staff see only the review links allowed by their scopes. Sign-in and admin review use compact shells.
6. Check Light, Dark, and System and every color palette on the header, menus, and footer. Verify focus, legibility, and hover state under each theme. Auth and admin shells use the same tokens with a quieter surface.

The browser journey is in `tests/e2e/marketplace-layout.spec.mjs`. The marketplace theme visual suite captures the full page for each palette in mobile and desktop projects.
