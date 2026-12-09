# Buyer catalog

Start the seeded local app using the [development guide](../../development.md). The catalog relies on the checked-in `20261122230000_catalog_category_hierarchy.sql` migration. Apply it to the local database before testing parent category filters.

1. Open `/en/catalog` at 320 px and at desktop width. On a phone, open Filters, apply or reset, and confirm focus returns to the Filters button when the sheet closes. At desktop width the filters stay beside the results. The page has no horizontal scrolling.
2. Choose a subcategory with All categories selected. Verify that its parent is selected automatically and only that parent's children remain. Change the parent and verify that the incompatible child clears. Apply with just the parent selected.
3. Open `/en/catalog?subcategory=clocks-and-watches` and then `/en/catalog?category=clocks-and-watches`. Both should select the same parent and return the published clock when seeded.
4. Combine search, seller, status, and price filters, then change the sort and choose Apply sort. Verify that the selected filters are submitted with the sort. With more than 24 matches, use Next and Previous and check that the URL retains the filters. A category shortcut should retain the other filters and start at the first page.
5. Verify a valid search with no matches shows the empty state and an invalid price shows a field-linked error. Clear the filters and check that they reset. Switch to Turkish and repeat the category selection to check labels and layout.
6. Hover a result card and tab to it. Both interactions should highlight the card, and pressing Enter or tapping the card should open its lot. Switch the brand and theme mode and check that the highlight and focus outline stay visible.
7. On the marketplace home, advance the featured carousel and check that the slide content reveals without changing the carousel height. Repeat with reduced motion enabled and confirm that the carousel advances without the reveal or sliding animation.
