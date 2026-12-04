# Features

## When to read

Read this to see what MyDevStudio currently does, which capabilities need OpenAI, Redis, or Stripe, and which flows are still local or sandbox-only. Use the linked manual guides when you need click-by-click checks. Start with [the README](../README.md) for setup and [architecture](architecture.md) for implementation boundaries.

This is the current product overview. It describes repository behavior, not a guarantee that every external service is configured in a deployed environment.

## Availability

| Capability                               | Status               | Dependency or boundary                                           |
| ---------------------------------------- | -------------------- | ---------------------------------------------------------------- |
| Platform homepage and fictional examples | Implemented          | Available without database credentials                           |
| Personal portfolio and CV studio         | Implemented          | Confirmed identity and profile migrations                        |
| Public username pages and PDFs           | Implemented          | Owner explicitly publishes the saved profile                     |
| Layouts, themes and languages            | Implemented          | Independent saved preferences                                    |
| Built-in and custom sections             | Implemented          | Validated profile document                                       |
| Private templates and import/export      | Implemented          | Separate account-private template table                          |
| Managed portfolios and transfer          | Implemented          | Administrator membership and database policies                   |
| CV upload extraction                     | Optional integration | OpenAI, Redis, consent and review                                |
| Saved AI profile inspector               | Implemented          | Authorized saved-profile read; no model call                     |
| Public portfolio chat                    | Optional integration | Published portfolio, owner opt-in, active Pro, OpenAI and Redis  |
| Multiuser premium chat and billing       | Sandbox implemented  | Reviewed migrations, Stripe test setup and webhook confirmation  |
| Private AI editing assistant             | Optional integration | Assigned Pro, bounded usage and explicit review/apply/save       |
| Hosted error monitoring                  | Planned              | Existing Pino logs; Sentry setup is documented but not installed |

## Guided setup and Studio preferences

New owners and existing owners using **Start from scratch** enter the same setup modal. Choose a work type, which sets the starting layout, and optionally import a CV. Add or revise details on separate section screens, review the Website and CV previews, and save a private draft. See [guided setup](testing/manual/onboarding.md).

The signed-in [profile menu](testing/manual/profile-menu.md) provides account navigation. Studio appearance and companion preferences sync with the signed-in account once the preferences migration is applied. Saved portfolio appearance is controlled in the portfolio editor. The companion feature guide tracks progress for signed-in users. See [appearance](testing/manual/appearance.md) and the [companion guide](testing/manual/companion-feature-guide.md).

Code: portfolio setup and the companion are shared Studio compositions in `@shared/assistant`. Studio account preferences use `/api/account-preferences` and are stored separately from saved portfolio appearance.

## Job Hunter and LinkedIn alerts

Confirmed owners can use `/studio/jobs` to keep private saved searches, matches, alerts and application status. Configured provider discovery and CV matching can suggest jobs. Owners can prepare and edit a tailored CV summary and cover letter before applying on the original job site. Scheduled scans, AI matching and browser alerts require their documented configuration. See [Job Hunter](testing/manual/job-hunter.md).

LinkedIn email alerts can be forwarded to a private inbox when the inbound relay is configured. Owners review imported links and choose what to keep. A reviewed job can be saved without a score. See [LinkedIn alert setup and verification](testing/manual/linkedin-job-alerts.md).

Code: the Job Hunter UI lives in `packages/assistant/src/portfolio/components/jobs`. The Studio app owns `/studio/jobs`, `/api/jobs`, and the inbound email and scheduled worker routes. Shared listing and email parsing code lives in `packages/lib/src/services/jobs`.

## Personal workspaces and sharing

Confirmed users enter through `/studio` and reach their own `/{username}/edit` workspace. A new account starts with a private profile and guided setup. Signing in never grants access to another person's editor or site moderation.

The studio edits profile/contact details, About, experience and achievements, projects, education, skills and spoken languages. Collections support editing and reordering. Changes remain a draft until **Save changes** succeeds. Discard restores the saved state; stale revisions produce a conflict instead of overwriting newer work.

Publishing makes `/{username}` and `/{username}/cv.pdf` available under the chosen access rules. Owners can use public, unlisted or password-protected sharing and schedule publication. Saved revision history is available in the studio. Unpublishing hides public reads, while previously downloaded files or search-engine copies may remain. Username changes change public links; earlier `/p/{id}` links resolve to the current username. Private downloads use authenticated endpoints. PDF hide-email/hide-phone preferences do not hide those details on the public website.

See [personal workspace setup](/docs/dev-studio/multiuser-cvs.md) and [Google login](/docs/dev-studio/google-login.md) for activation and access rules.

## Layout, appearance and language

| Setting            | Choices                                                           | Behavior                                                                                                                                                                                                                                                                                     |
| ------------------ | ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Portfolio layout   | Engineer, Designer, Consultant, Minimal, Trainer, Content creator | Engineer keeps the original career layout; Designer emphasizes a project gallery; Consultant places introduction beside career content on wide screens; Minimal uses a quieter column. Trainer highlights coaching and credentials, and Content creator highlights featured posts and series |
| Theme              | Studio, Paper, Graphite, Bloom, Gloom, Ink, Dune, Harbor          | Ready palettes: cool studio, warm serif, neutral mono, lavender, dim plum, square serif, sun-warm sand, or sea navy                                                                                                                                                                          |
| Accent             | Registered palette colors                                         | Shared accent choice; independent of layout                                                                                                                                                                                                                                                  |
| Default color mode | Dark, Light, Match device                                         | Visitors can override color mode locally                                                                                                                                                                                                                                                     |
| Portfolio language | English, Spanish, Turkish                                         | Website labels, actions, dates and HTML language                                                                                                                                                                                                                                             |
| CV language        | English, Spanish, Turkish                                         | Independent PDF labels, dates, title and Content-Language header                                                                                                                                                                                                                             |
| CV format          | Classic, Editorial, Compact, ATS-friendly, ATS-friendly compact   | Independent document layout; all use the same canonical profile                                                                                                                                                                                                                              |

Themes work with all six layouts in light/dark mode. Appearance thumbnails and preview mode are local previews; changing preview mode does not silently change the saved default. The homepage and editor use platform styling rather than inheriting the portfolio theme. Visitor overrides remain scoped to profiles/examples.

Existing documents default to Engineer, Studio, English and Classic where settings are absent. A new user's first layout selection suggests a CV format; later layout changes preserve their chosen CV format. Layout and theme changes do not publish, change usernames or replace profile content.

Language choices localize the interface, not authored prose. Names, biographies, project descriptions, skills and qualifications stay as entered. The platform/editor/sign-in UI remains English. There are no alternate-language routes or automatic translation service.

Project covers use validated public image URLs loaded by the visitor's browser with no referrer. Missing images have a usable placeholder. The app/PDF renderer does not fetch arbitrary remote project images.

## Sections, ordering and media

Built-in About, Experience, Projects, Skills, Education and Languages sections use canonical profile content. Owners can select compatible presentations, hide sections and choose included items. Empty selections include no items; absent selections include all compatible items, including future additions. Private projects remain excluded.

Custom sections support creation, names, duplication, deletion, visibility, authored items and compatible profile-source bindings. The library includes 42 converted PageForge families plus native custom/services/social sections. Reusable views include cards, gallery, carousel, timeline, accordion, tabs and text.

Section order supports pointer/touch dragging, move buttons and keyboard controls. Built-in and custom sections can share an explicit sequence; reset restores layout defaults. The introduction, contact area, original testimonials and footer retain their established positions. Portfolio-only section choices do not change PDF inclusion.

Optional image/video hero backgrounds support poster, position, overlay and playback controls. Reduced motion pauses automatic playback. Social work is curated from public links: YouTube loads a privacy-enhanced player after a visitor action; Instagram and Pinterest cards link to original posts. Automatic feeds, scraping, media uploads and transcoding are not provided.

See [section contracts](/docs/dev-studio/section-system.md), [templates](dev-studio/section-templates.md) and [the source mapping](reference/pageforge-section-migration.md). Contact/newsletter/shop/pricing sections do not provision mail, subscriptions, checkout or booking services.

## Templates and import/export

Each account can save up to five templates in its private library. The library has its own immediate save; applying a template changes only the portfolio draft and still requires **Save changes**.

Configuration-only export omits personal authored content by default. Including authored content, media and bindings is explicit. Imports are validated and reviewed before applying; append or confirmed replacement creates fresh section/item IDs. Imports cannot change identity, ownership, username, publication or CV settings. See [template limits and formats](dev-studio/section-templates.md).

## CV generation and extraction

Public and private PDF downloads share `packages/assistant` and its Handlebars/JSON template. The canonical saved profile supplies content; there is no committed CV PDF to keep in sync. Page size, text size, inclusion and contact preferences remain independent where exposed in the editor. Local public generation uses `pnpm cv:generate`.

Optional **Import CV** accepts PDF, DOCX or UTF-8 text up to 3 MB. After consent, the server validates the file, authorizes the user, applies Redis limits and sends it to OpenAI. The original file is not stored in Supabase. Provider data policies still apply.

Users review and correct extracted fields, select groups to replace and apply them to the draft. Missing facts are not invented; new projects start hidden. Apply does not save or publish. Cancel/failure leaves the existing draft intact. See [CV import](dev-studio/cv-import.md) for exact limits, models, retention caveats and tests.

## Managed portfolios

Authorized administrators can create private temporary portfolios, import validated JSON, edit them, download private PDFs and explicitly publish. These records use administrator authorization, not a shared login or password.

Transfer requires a verified recipient and revision checks. An untouched private starter can be preserved before assignment; an edited/published recipient portfolio blocks transfer. Main cannot become managed, and the manager loses access after transfer. No invitation email is sent. See [managed portfolios](dev-studio/managed-portfolios.md).

## Trello boards

Platform administrators can open **Trello boards** from the Studio profile menu, browse the connected account's open boards, and create private boards with starter lists or an empty layout. Select **Open board** to work inside Studio. You can edit or delete a board, add lists, create and edit cards, delete cards, reorder cards by dragging, move cards between lists by dragging or using the card's list selector, and read or post comments. **Open in Trello** remains available for member management and other Trello settings.

Set `TRELLO_API_KEY` and a Trello token with read and write access in `TRELLO_API_TOKEN` on the server. Set `TRELLO_WORKSPACE_ID` to choose the destination workspace. When omitted, Trello chooses the default destination for the connected account.

## AI knowledge and chat

The AI profile tab inspects knowledge derived from the saved revision, not unsaved drafts. Public knowledge contains published, visible content; owner knowledge contains the full saved document and stays behind authorized reads. Inspecting it makes no provider request.

Public visitor chat is available on the main portfolio and on eligible published Pro portfolios whose owners enable it. Each request re-reads the published snapshot, validates input and enforces Redis limits; missing/private profiles do not fall back to someone else's data. Conversation state is scoped by portfolio and revision.

See [AI foundation](/docs/dev-studio/portfolio-ai-foundation.md) for projections, limits, provider behavior and the remaining rollout.

## Homepage and fictional examples

The platform homepage has separate branding, metadata and theme storage. Its signed-in action resolves the user's editor without creating a workspace during the homepage read. The main example link follows the main profile's readable username; the external published-example fallback does not expose private records.

The layout gallery offers fictional examples for each supported layout. Filters, previous/next controls and swipe have no autoplay and respect reduced motion. Illustrative portfolio/CV tabs are keyboard accessible and never save changes.

Examples live at `/p/examples/{slug}`, with matching `/cv.pdf` downloads. They work without database records, identify themselves as fictional and use noindex/nofollow. Keep their identities fictional and contact addresses under example.com. Edit gallery data in `apps/my-dev-studio/services/examples/data.ts` and assets in `apps/my-dev-studio/public/examples`.

Code: homepage routing and metadata live under `apps/my-dev-studio/app`. The homepage FAQ copy is `packages/config/src/copy/site-copy/faq.ts`; keep it aligned with the visible feature cards and this inventory.

## Search and public branding

Set `NEXT_PUBLIC_SITE_URL` to the canonical deployment origin. A profile's external website URL does not control the platform canonical URL.

Published pages derive titles, descriptions, canonical links, sharing cards, locale metadata and Person structured data from public content. The homepage uses platform metadata. Private editors and fictional examples remain noindex.

`/{username}/icon.svg` and `/{username}/share.png` use the published name, initials, role and accent. The sharing image is 1200 by 630 pixels. Private/missing profiles return 404, including for signed-in owners. These assets use no-store and do not fetch remote profile media. Already downloaded copies remain outside application control.

`/sitemap.xml` includes the homepage and published valid usernames, using anonymous reads of username/update columns and deterministic pagination. Without database configuration it lists only the homepage. Database errors fail the request instead of returning a silently incomplete list. Partition the sitemap before reaching 50,000 published portfolios.

`/robots.txt` advertises the sitemap and discourages crawling private/editor/API/auth/redirect/example/PDF routes. Crawler guidance is not authorization and does not guarantee indexing or rankings.

## Known boundaries and verification

Automated coverage includes layout/theme/language combinations, profile saves and publication, sections/templates, generated PDFs/assets, metadata/sitemap exclusions, managed access and AI request contracts. Browser tests use synthetic fixtures; they do not certify live OAuth, production RLS, paid model responses, Safari or Firefox. See [testing](testing.md).

Premium entitlements, bounded usage, sandbox billing, visitor chat and private editing proposals are implemented. Real checkout/webhook and paid model verification remain independent operational checks before launch. External commerce, automatic social feeds and media upload/transcoding need separate integrations. Hosted monitoring remains a setup plan in [observability](observability.md), not an active service.

Stripe sandbox billing is available at `/studio/billing` once its server configuration and migrations are installed. Checkout, customer portal and signed subscription webhooks are implemented; live keys remain disabled and actual sandbox checkout verification is required. See [setup and limitations](/docs/dev-studio/stripe-billing.md).

Pro owners can opt into a public portfolio assistant at `/studio/billing`. The reusable chat widget supports all portfolio layouts, with public-only context, isolated session history and reserved usage accounting. Existing main portfolio chat keeps its original behavior. See [premium portfolio chat](/docs/dev-studio/premium-portfolio-chat.md) for migration and verification requirements.

## Private AI editing assistant

Pro owners can generate validated changes from the AI assistant editor tab, review before/after values and apply selected fields to their draft. Saving remains explicit. Public visitor chat is independent of private assistant access. See [private AI editor](/docs/dev-studio/private-ai-editor.md) for supported fields, privacy, accounting and setup.

## Plans and demo testing

The homepage compares Free and Pro with dynamic sandbox pricing and bounded AI allowances. The subscription page exposes the same test price, and the editor links to plan/usage settings. A guarded server-only helper can seed fictional content into a separate verified empty account for private feature testing. See [plans and demo checklist](/docs/dev-studio/pricing-and-demo.md).

## Premium account status

Subscription settings show plan access, its end date, assignment/publication, separate AI usage and remaining attempts. Readiness explains missing Pro, assignment, service configuration, allowance, publication and visitor opt-in. Refresh status reloads account data without creating Stripe sessions or model requests. Checkout return never grants access. Billing errors use safe codes and next actions instead of raw provider payloads. See [premium status](/docs/dev-studio/premium-status.md).

## Optional Google profile import

Owners can request selected Google profile categories after normal login, review available name/email, city, phone, birthdate and current job details, then apply chosen fields to their draft. Google consent is separate from basic login and does not read mail or contacts. Birthdate is off by default and can become public profile data if explicitly saved; existing page/PDF layouts do not display it. People API/OAuth setup and verification are required. See [Google profile import](/docs/dev-studio/google-profile-import.md).
