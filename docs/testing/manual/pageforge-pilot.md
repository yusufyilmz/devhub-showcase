# PageForge template pilot and rollout

**Prerequisites.** Run Studio on port 3001 with `PAGEFORGE_BUILDER=true`. Apply the PageForge migrations through `20261203090300` on disposable Supabase data. Use fictional content, one confirmed owner, a second owner and a signed-out visitor. A Free account can apply one whole-site starter, so use separate disposable accounts or a disposable Premium entitlement for multiple sites.

| Starter | Local URL | Action | Expected result | Evidence |
| --- | --- | --- | --- | --- |
| Blank | [Sites](http://localhost:3001/studio/sites) | Create Home and About, edit both, publish and withdraw. | Each public route follows the active release. Legacy portfolio and CV routes still resolve. | Covered by the existing blank workflow. |
| Portfolio | [Portfolio starter](http://localhost:3001/studio/sites/templates?starter=portfolio) | Preview, apply both pages, revise Projects and follow Contact in the published site. | Home and Contact have independent editable sections. Contact lands on the published page. | Disposable SQL tests cover template application and public projection. Hosted browser check **Not run**. |
| Product Launch | [Product Launch starter](http://localhost:3001/studio/sites/templates?starter=product-launch) | Preview, apply, switch Cover to Flow, edit Pricing and review the checkout link. | The same content survives layout changes. Replace the sample HTTPS destination before publishing. | Disposable SQL tests cover template application and public projection. Checkout provider check **Not run**. |
| Photo Gallery | [Photo Gallery starter](http://localhost:3001/studio/sites/templates?starter=photo-gallery) | Apply, upload and approve two fictional images, attach them to photo slots, add captions and alt text, publish, and use arrow keys and Escape in the lightbox. | Unfilled slots show editable sample copy. Approved images render in a responsive grid and support keyboard browsing. | Disposable SQL tests cover starter publication. Hosted image and keyboard journey **Not run**. |
| Restaurant | [Restaurant starter](http://localhost:3001/studio/sites/templates?starter=restaurant-menu) | Apply both pages, edit a menu item, then open the published Menu and print. Use its canonical `/s/:handle/menu` URL for a QR code and republish after an edit. | The same URL reflects the latest release. Zero prices show as zero, omitted prices show “Ask for price,” and print omits site chrome. | Disposable SQL tests cover template application and public projection. Physical QR scan **Not run**. |

## Local verification

The Studio and Storybook builds passed. An HTTP smoke test using disposable PGlite data previewed, applied, replayed and published all four starters, loaded each as a signed-out visitor, checked usage in site settings, and confirmed the legacy portfolio and CV routes. In Storybook at 360 pixels, Enter opened the selected photo, Right Arrow advanced it, and Escape restored focus. The menu showed zero and omitted prices as expected.

The 10 Playwright journeys were blocked at Chromium launch. The sandbox also prevented standalone PostgreSQL from starting, so the last-slot race across independent PostgreSQL sessions was **Not run**. PGlite covered idempotency, limits, Stripe entitlement replay and rollback behavior.

## Capacity and Stripe

Use [Sites](http://localhost:3001/studio/sites) to inspect site usage and the fixture's settings page at `/studio/sites/:siteId` for page and image usage. Free starts at one site, five active pages per site and 100 MB per account. Premium starts at three sites, 50 pages per site and 2 GB per account. Retained images count even while awaiting approval or after revocation. A failed request does not consume a slot. Archived pages stop counting, and restoring one requires capacity again.

Use [Plan and billing](http://localhost:3001/studio/billing) with an existing disposable Stripe test-mode setup. Upgrade, replay the test webhook, and then cancel or let entitlement expire. Verify limits from the Sites screen and a write at the limit. The existing Stripe webhook reconciles the provider subscription and uses its event ledger. PageForge treats expired, canceled and past-due access as Free, consistent with the existing entitlement model. Drafts and active releases remain accessible after a downgrade. The real Stripe test-mode journey was **Not run**.

## Pilot controls

Before inviting owners, validate the existing legacy route claims, publish two synthetic pages, and check signed-out access, mobile overflow, keyboard navigation, draft isolation and withdrawal. Confirm that no authored content or payment identifiers appear in the operational logs. Measure publication or quota errors before increasing the cohort.

- In the disposable database, set the single row in `private.pageforge_rollout` to `invited_only=true` and insert test account IDs into `private.pageforge_invites`. Verify that existing published pages stay reachable.
- Set `writes_enabled=false` to pause draft edits and allocations. Set `publishing_enabled=false` to pause new releases and restores independently. Withdrawal stays available. Re-enable publishing before restoring a known-good release.
- Open a synthetic public route and submit **Report this site**. Reports are grouped by site, release, category and day. Review `private.pageforge_reports` and the corresponding audit events using the operator role. Withdraw only the reviewed live release using `pageforge_operator_withdraw(site_id, expected_release)`.
- Review publish and withdrawal events in `private.pageforge_events`, quota messages in server logs, and aggregate conversions in `private.pageforge_daily_conversions`. Capture an owner trial for every starter and record median publish and first-page load time before expanding the pilot. Proposed pilot gates are all fixture owners completing create, edit and publish without help, zero observed privacy or broken-route incidents, and median publication under two seconds on a two-page site. Record image storage and egress cost per active site and keep it below the expected subscription margin before opening paid access. Hosted rollout rehearsal and cost measurements are **Not run**.

## Industry starters

Use one disposable account per starter. On the template page, keep both pages selected. Create the site, edit the CTA or the availability text, review publication, and open the resulting site signed out. At phone and desktop widths, focus the main link and press Enter. The second page keeps the sample external destination labeled. Replace it with the owner's verified booking, community or inquiry URL before real publication.

| Starter | Main visitor action | Second page check |
| --- | --- | --- |
| [Personal Trainer](http://localhost:3001/studio/sites/templates?starter=trainer) | Explore programs | Availability requires confirmation |
| [Fan Page](http://localhost:3001/studio/sites/templates?starter=fan-page) | Browse the archive | Written recap remains accessible when photos are missing |
| [Showroom](http://localhost:3001/studio/sites/templates?starter=showroom) | Browse the collection | Sold sample is labeled and the remaining action is an inquiry |
| [Emlakçı](http://localhost:3001/studio/sites/templates?starter=emlakci) | View properties | Let property has no active viewing |
| [Service and Event](http://localhost:3001/studio/sites/templates?starter=service-event) | See services | No confirmed dates are displayed |

The template unit tests checked the remapped visitor links. The disposable PGlite tests stored and published all five new starter fixtures. Hosted provider destinations are sample links.
