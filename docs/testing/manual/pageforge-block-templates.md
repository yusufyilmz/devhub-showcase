# PageForge block templates, list and gallery sections — manual testing

**Scope/status:** Implemented. Adds a `list` section kind (variants: features, pricing, testimonials, stats, FAQ, links, logos, steps) and a `gallery` section kind (grid, masonry, featured) whose images open in the lightbox. Includes thirteen block-based starters grouped by category, among them three link-in-bio versions and a photographer gallery.

**Prerequisites:** Preview built from this branch, with migration `supabase/migrations/20261205100000_pageforge_list_gallery_sections.sql` applied to the preview database. You also need a disposable owner account with PageForge builder access and one free site slot. Creating a site uses one slot of the site allowance. Uploading uses the image allowance. Use two or three fictional PNG or JPEG files under 2 MB.

Use [shared setup and result rules](index.md#before-you-start). Replace the hostname/account placeholders.

**Manual result:** Not run. Record preview URL, commit/PR, tester/date, role and safe evidence when executing.

| Step | Clickable URL | Route path | Action | Expected result | Actual result / evidence |
| --- | --- | --- | --- | --- | --- |
| 1 | [Open templates](https://mydevstudio.vercel.app/studio/sites/templates) | `/studio/sites/templates` | Review the starter picker. | Starters are grouped under Landing pages, Link in bio, Business, Personal and creative, and Basics. The selected starter is filled. | Not run |
| 2 | [SaaS Landing · Classic](https://mydevstudio.vercel.app/studio/sites/templates?starter=saas-landing) | `/studio/sites/templates?starter=saas-landing` | Scroll the preview in light and dark appearance. | The preview shows the hero, logo row, feature cards with icons, stats band, testimonials, three pricing cards with "Most popular" on Team, the FAQ accordion and the CTA. | Not run |
| 3 | [Link in Bio · Creator](https://mydevstudio.vercel.app/studio/sites/templates?starter=links-creator) | `/studio/sites/templates?starter=links-creator` | View at 375 px width. | Full-width rounded link buttons for Instagram, TikTok, YouTube, OnlyFans, WhatsApp (highlighted), Telegram and the shop. A Photos page uses the gallery layout. | Not run |
| 4 | [Link in Bio · Creator](https://mydevstudio.vercel.app/studio/sites/templates?starter=links-creator) | `/studio/sites/templates?starter=links-creator` | Enter a site name and handle, keep both pages and create the site. | A draft opens with Links as the homepage and an editable list section. | Not run |
| 5 | Draft page builder | `/studio/sites/<site>/pages/<page>` | Select the links list. Edit an item title and URL, add an item, move it up, change the variant to Features, then save and reload. | Edits persist after reload. An `http://` URL is rejected with a validation message, and nothing is saved. | Not run |
| 6 | Draft page builder | `/studio/sites/<site>/pages/<page>` | Choose "List (features, pricing, links…)" in the section type picker and add it. | A three-item Highlights feature list is added and saves. | Not run |
| 7 | Published site | `/<handle>` | Publish the draft and open it signed out. | List sections render as in the preview. Link buttons open their HTTPS URLs. | Not run |
| 8 | [Photographer and Gallery](https://mydevstudio.vercel.app/studio/sites/templates?starter=photographer) | `/studio/sites/templates?starter=photographer` | Preview, then create the site. | The preview shows dashed placeholder tiles under "Selected work" and on the Portfolio page. | Not run |
| 9 | Draft page builder | `/studio/sites/<site>/pages/<page>` | Select "Selected work". In **Gallery images**, upload two files with **Upload new photos**. Add one existing image with **Add from site images**, edit alt text and a caption, reorder, then apply and save. | The uploads appear with **Needs approval**. Unsaved edits on the page stay. The canvas shows the featured layout after you apply the changes. | Not run |
| 10 | Release review | `/studio/sites/<site>/release` | Try to publish before approving. Then choose **Approve for publishing** in the gallery editor and publish. | Publishing is blocked with "Approve or remove visible images before publishing" until approval, then succeeds. | Not run |
| 11 | Published site | `/<handle>` | Signed out, click a gallery photo. Use the arrow keys or buttons, then Escape. | The lightbox opens on the clicked photo with captions and N / M counter, and focus returns to the photo on close. An empty gallery shows no placeholder tiles. | Not run |
| 12 | Transfer | `/studio/sites/<site>` | Export the site with and without content. | List sections without content keep their item count with titles "Item 1…" and no links or descriptions. Galleries export with no images in both modes. | Not run |

## Related evidence and detail

- Schema and limits: `packages/lib/src/schemas/page/pageforge.ts`; database checks, the gallery image approval gate and the public image allowlist: `supabase/migrations/20261205100000_pageforge_list_gallery_sections.sql`. The migration was checked against a disposable local Postgres 16 with stub tables. It has not been applied to a Supabase project.
- Gallery rendering and editing: `packages/ui/src/sections/pageforge/gallery-content.tsx`, `apps/my-dev-studio/views/pageforge/gallery-images-editor.tsx`; editor uploads use `Accept: application/json` on `apps/my-dev-studio/app/api/studio/sites/[siteId]/assets/route.ts`.
- Starters: `packages/lib/src/services/pageforge/block-templates.ts`, shared helpers in `starter-kit.ts`.
- Rendering and editing: `packages/ui/src/sections/pageforge/list-content.tsx`, `list-editor.tsx`; stories in `block-starters.stories.tsx`.
- Automated: `block-templates.test.ts`, `pageforge.test.ts` (list and gallery sections), `list-content.test.tsx`, `gallery-content.test.tsx`, `gallery-images-editor.test.tsx`, assets `route.test.ts`.
- The AI assistant still proposes hero, text and CTA sections only.
- Brand logos are not bundled. Platform links use generic icons next to the platform name.
