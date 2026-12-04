# PageForge foundation manual testing

**Scope and status.** The generic draft contract, owner-scoped persistence, revisioned draft actions and shared page composition support the [private builder](pageforge-builder.md). Public releases are tracked separately.

**Prerequisites.** Set `PAGEFORGE_BUILDER=true` and apply the PageForge migrations to a disposable Supabase project. Use two confirmed fixture accounts and seed a site with Home and About for the first account. Start MyDevStudio on port 3001 and Storybook on port 6006. Replace the route IDs below with the disposable seed IDs. Keep the sign-in cookies in the browser.

**Manual result.** Hosted checks were not run. Automated evidence below uses disposable data.

| Step | Clickable URL | Route path | Action | Expected result | Actual result and evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open Home](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002) | `/studio/sites/:siteId/pages/:pageId` | Open the editor as the owner and compare the canvas with **Open saved preview**. | The saved draft shows the expected placements and current revision. | Hosted manual check **Not run**. |
| 2 | [Save Home](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002) | `/studio/sites/:siteId/pages/:pageId` | Add a Text section and choose **Save page**. Reload, then open a second tab to check a stale revision and choose **Reapply my edits**. | The save advances one revision. A stale save preserves local edits and reapply uses the latest saved revision. | Action and DOM tests cover conflicts and replay. Hosted manual check **Not run**. |
| 3 | [Check Home access](http://localhost:3001/studio/sites/10000000-0000-4000-8000-000000000001/pages/10000000-0000-4000-8000-000000000002) | `/studio/sites/:siteId/pages/:pageId` | Open the editor in another account and in a signed-out window. Revisit as the owner. | The other account receives 404 and the signed-out visitor is redirected to login. The owner draft is intact. | Action and PGlite isolation tests cover authorization. Hosted manual check **Not run**. |
| 4 | [Open the populated composition](http://localhost:6006/iframe.html?id=sections-pageforge-page-composition--populated) | `/iframe.html?id=sections-pageforge-page-composition--populated` | Inspect the page at 320 and 1440 pixels. Press Tab, activate **Skip to content**, then navigate the site links and CTA by keyboard. | There is one page heading. The Aside stacks at 320 pixels and is beside Main at 1440 pixels. The long word wraps. Skip focuses Main. | Storybook build and static markup test passed. |
| 5 | [Open the empty composition](http://localhost:6006/iframe.html?id=sections-pageforge-page-composition--empty) | `/iframe.html?id=sections-pageforge-page-composition--empty` | Open About with no placements. | The shell still renders. No blank section headings or links appear inside Main. | Storybook build passed. |
| 6 | [Change the layout](http://localhost:6006/iframe.html?id=sections-pageforge-page-composition--layout-change) | `/iframe.html?id=sections-pageforge-page-composition--layout-change` | In **Page layout**, choose **Flow**. Cancel once, then choose Flow and activate **Move and switch**. | Cancel restores Split Scroll. Confirmation moves Aside into Main, keeps section order and restores focus to the selector. | The layout operation unit test passed. |

## Contract and automated checks

- Run `pnpm exec vitest run --project unit packages/lib/src/schemas/page packages/lib/src/services/pageforge packages/ui/src/sections/pageforge` for the model, draft commands and composition. The strict v0 import shapes support settings without a theme, pages without SEO and text sections with a `text` field. Writes use v1. Other versions and unknown fields are rejected.
- Run `pnpm exec vitest run --project pglite packages/lib/src/db/rls/pageforge.test.ts` for owner access, anonymous denial, foreign keys, uniqueness, atomic rollback and idempotency.
- Run `pnpm --filter storybook-app build-storybook` to compile the populated, 320-pixel, empty and layout change fixtures.
