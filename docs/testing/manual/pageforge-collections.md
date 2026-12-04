# PageForge collections

Run Studio on port 3001 with `PAGEFORGE_BUILDER=true`. Apply the PageForge migrations through `20261203090400` to disposable Supabase data.

1. Open [Sites](http://localhost:3001/studio/sites), create a site with Home and About, then open **Collections**. Save a Posts collection with the slug `journal` and bind both pages to it.
2. Save a post with a title, summary, body, byline and tag. Set **Release status** to **Include in next release**. Add a second post with **Draft**. Before publication, the collection and both entry URLs return 404.
3. Review publication. Check the staged entry count and publish. Visit Home and About signed out. Both lists should show the first post with its summary and byline. Follow it to `/s/:handle/journal/:entry` and confirm the body and canonical URL. The draft entry returns 404.
4. Open `/s/:handle/journal`, filter by tag and confirm only matching posts appear. Add at least 13 staged entries and republish to exercise the next page. Embedded lists show up to six entries and link to the collection index.
5. Mark the first post **Withdraw on next release**. The old public snapshot still shows it. Publish and verify that it is gone from both lists and its detail URL is 404. Restoring the previous release restores its matching collection snapshot.
6. Repeat with a Products or Properties collection. Set a zero price and choose **Unavailable**. The list and detail should agree on price and availability. An empty list displays an empty state. Check list and detail on phone and desktop and follow links with the keyboard.
7. Try creating a collection at an authored slug, adding a page at the collection slug, and binding a page from another site. Each write should fail. Draft data is available only to the confirmed owner. Free allows up to 30 active entries per site and Premium up to 500. Both have a retained cap of 500 and a limit of 12 collections per site.

PGlite exercises revision conflicts, isolation, publication, binding, filtering, withdrawal and route collisions. Hosted Supabase migration and mobile browser verification are separate.
