# PageForge Site Builder and Page Builder manual testing

**Scope and status.** The private, flag-gated workspace creates blank sites and lets owners edit a saved draft. The editor uses Server Actions to save drafts and load the latest revision when reapplying local edits. The public release workflow is tracked separately.

**Prerequisites.** Apply the three PageForge migrations to disposable Supabase data, set `PAGEFORGE_BUILDER=true` in the Studio app, and run Studio on port 3001. Use two confirmed test accounts. Replace the sample IDs in the URLs with the IDs from the browser after creating a site and page.

**Manual result.** Hosted browser checks were not run. PGlite and DOM tests use fictional data.

| Step | Clickable URL | Route path | Action | Expected result | Actual result and evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open Sites](http://localhost:3001/studio/sites) | `/studio/sites` | Sign in, enter **Paper & Form** and **paper-and-form**, then choose **Create site**. Use **Create page** to make Home and About. | The blank site opens in settings. Its first page becomes Home. Each page has its own editor URL. | First-homepage assignment verified in PGlite. Hosted manual check **Not run**. |
| 2 | [Open the fixture site](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001) | `/studio/sites/:siteId` | Change the theme and language, add and reorder navigation links, choose a homepage, and save. Rename About to Company and reload. | Settings persist, the navigation label and slug change, and the navigation order retains the same page ID. | Navigation identity after rename verified in PGlite. Hosted manual check **Not run**. |
| 3 | [Manage pages](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001) | `/studio/sites/:siteId` | Duplicate a page with an unused slug, then try another duplicate with the same slug. Archive Home with no replacement, then select an eligible replacement and try again. | The copy uses new IDs. The repeated slug is rejected. Home requires an eligible replacement. The successful archive removes the old page from navigation and preserves history. | Duplicate IDs, uniqueness, archive guards and history verified in PGlite. Hosted manual check **Not run**. |
| 4 | [Edit a fixture page](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002) | `/studio/sites/:siteId/pages/:pageId` | Add Hero, Text, and Call to action. Change content in the inspector and apply it. Use Tab and Enter on the movement buttons, duplicate a section, edit the copy, and save. Reload, then repeat with a different layout on About. | The editor restores focus after moves. The copy can be edited independently. Each page reloads its saved composition. | Focus recovery, outline ordering, copy editing and saving through the supplied action verified in the DOM. Hosted manual check **Not run**. |
| 5 | [Open saved owner preview](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002/preview) | `/studio/sites/:siteId/pages/:pageId/preview` | Open the saved preview as the owner and revisit it with a different account and signed out. Use **Phone** and **Desktop** in the editor to compare the canvas. | Only the owner can render the preview. It reflects the saved draft and is excluded from indexing. The canvas shows local edits with the same composition. | Phone control verified in the DOM. Hosted owner-preview check **Not run**. |
| 6 | [Exercise a two-tab conflict](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002) | `/studio/sites/:siteId/pages/:pageId` | Open the same page in two tabs. Save in tab A, then try saving different changes in tab B. Review saved preview and choose **Reapply my edits** in tab B. Finally repeat with the network temporarily disconnected. | Conflict keeps tab B's edits visible. Reapply loads the latest revision for review before saving. Retry uses the same request ID after a network failure. | Both recovery paths verified in DOM request tests. Hosted manual check **Not run**. |

## Automated checks

- `pnpm exec vitest run --project pglite packages/lib/src/db/rls/pageforge.test.ts`
- `pnpm exec vitest run --project unit apps/my-dev-studio/views/pageforge`
- [Document, API and Storybook guide](pageforge-foundation.md)

## Draft limits and system appearance

- Apply repeated edits to a long section until the editor asks you to save the current batch. Save the applied changes, then apply the text still in the inspector and save again.
- Set a site's theme to **System**. With the published page open signed out, switch the operating system between light and dark. The site follows the system preference. A site set to **Light** or **Dark** keeps that appearance.
