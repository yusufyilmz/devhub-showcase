# PageForge foundation manual testing

**Scope and status.** The generic draft contract, owner-scoped persistence, revisioned API and shared page composition support the [private builder](pageforge-builder.md). Public releases are tracked separately.

**Prerequisites.** Set `PAGEFORGE_BUILDER=true` and apply the PageForge migrations to a disposable Supabase project. Use two confirmed fixture accounts and seed a site with Home and About for the first account. Start MyDevStudio on port 3001 and Storybook on port 6006. Replace the route IDs below with the disposable seed IDs. Keep the sign-in cookies in the browser.

**Manual result.** Hosted checks were not run. Automated evidence below uses disposable data.

| Step | Clickable URL                                                                                                                               | Route path                                                           | Action                                                                                                                                                                             | Expected result                                                                                                                          | Actual result and evidence                                                          |
| ---- | ------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| 1    | [Read Home API](http://localhost:3001/api/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002)     | `/api/studio/sites/:siteId/pages/:pageId`                            | Open the URL while signed in as the first account. Copy the revision and inspect the ordered placements and section IDs.                                                           | The response contains the page and exact section documents with `Cache-Control: private, no-store`.                                      | Route and PGlite tests passed. Hosted manual check **Not run**.                     |
| 2    | [Edit Home API](http://localhost:3001/api/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002)     | `/api/studio/sites/:siteId/pages/:pageId`                            | Send the example PATCH below from a same-origin browser session. Send it again unchanged, then send it with a fresh request ID and the original expected revision. Reload via GET. | The first PATCH advances one revision. The retry returns that same revision. The third call returns 409. Reload shows one added section. | PGlite snapshot, replay and conflict tests passed. Hosted manual check **Not run**. |
| 3    | [Check Home access](http://localhost:3001/api/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002) | `/api/studio/sites/:siteId/pages/:pageId`                            | Read and edit as the second account, then read signed out. Send a PATCH with a different origin.                                                                                   | The foreign owner gets 404, signed-out GET gets 401, and the foreign-origin PATCH gets 403. The draft remains intact.                    | Route and PGlite isolation tests passed. Hosted manual check **Not run**.           |
| 4    | [Open the populated composition](http://localhost:6006/iframe.html?id=sections-pageforge-page-composition--populated)                       | `/iframe.html?id=sections-pageforge-page-composition--populated`     | Inspect the page at 320 and 1440 pixels. Press Tab, activate **Skip to content**, then navigate the site links and CTA by keyboard.                                                | There is one page heading. The Aside stacks at 320 pixels and is beside Main at 1440 pixels. The long word wraps. Skip focuses Main.     | Storybook build and static markup test passed.                                      |
| 5    | [Open the empty composition](http://localhost:6006/iframe.html?id=sections-pageforge-page-composition--empty)                               | `/iframe.html?id=sections-pageforge-page-composition--empty`         | Open About with no placements.                                                                                                                                                     | The shell still renders. No blank section headings or links appear inside Main.                                                          | Storybook build passed.                                                             |
| 6    | [Change the layout](http://localhost:6006/iframe.html?id=sections-pageforge-page-composition--layout-change)                                | `/iframe.html?id=sections-pageforge-page-composition--layout-change` | In **Page layout**, choose **Flow**. Cancel once, then choose Flow and activate **Move and switch**.                                                                               | Cancel restores Split Scroll. Confirmation moves Aside into Main, keeps section order and restores focus to the selector.                | The layout operation unit test passed.                                              |

Example PATCH body for an empty Home at revision 1. Replace the expected revision and choose a fresh UUID for each new edit.

```json
{
  "requestId": "10000000-0000-4000-8000-000000000003",
  "expectedRevision": 1,
  "operations": [
    {
      "type": "add",
      "index": 0,
      "region": "main",
      "presentation": { "variant": "prose", "surface": "plain", "width": "reading" },
      "section": { "schemaVersion": 1, "kind": "text", "body": "Welcome to the sample site." }
    }
  ]
}
```

## Contract and automated checks

- Run `pnpm exec vitest run --project unit packages/lib/src/schemas/page packages/lib/src/services/pageforge packages/ui/src/sections/pageforge` for the model, draft commands and composition. The strict v0 import shapes support settings without a theme, pages without SEO and text sections with a `text` field. Writes use v1. Other versions and unknown fields are rejected.
- Run `pnpm exec vitest run --project pglite packages/lib/src/db/rls/pageforge.test.ts` for owner access, anonymous denial, foreign keys, uniqueness, atomic rollback and idempotency.
- Run `pnpm --filter storybook-app build-storybook` to compile the populated, 320-pixel, empty and layout change fixtures.
