# MyDevStudio final plan

December 7, 2026

The core PageForge routes, editor entry points, server-action migrations, and performance changes are already present in code. The remaining work is to prove the signed-in create-to-publish journey, close specific design and accessibility gaps, and verify the shared component library and Code Connect. Installed App Pages still need a product and implementation decision. Each checklist below is open until its acceptance evidence is recorded.

Complete signed-in release verification first. Figma review and library reconciliation can proceed alongside it. Record code completion, local tests, preview, production rollout, Figma approval, and published Code Connect as separate milestones.

## 1. Verify the PageForge release path

**Already present.** The private workspace lives at `/studio/sites/{siteId}` and the public site at `/{handle}`. The blank-site, template, import, editor, preview, settings, translations, release, domain, collections, and assistant routes exist. The checked-in migrations cover drafts, releases, routes, domains, and related storage. Next.js already defines the legacy `/admin`, `/s/*`, `/p/*`, `/reviews`, and `/domain` redirects.

- [ ] Replay blank, template, and supported AI/import entry points from a signed-in preview session. Verify that first save produces a private draft and an owner editor/preview, and that the first public address is chosen in the release flow. The current create and starter actions still accept a submitted handle, so check the real forms and action contracts before declaring that transition complete. Test duplicate submission, owner isolation, autosave conflicts, unsafe media, reserved handles, and rollback.
- [ ] Publish and republish real snapshots on an approved preview deployment. Check signed-out rendering, English and Turkish navigation, aliases and legacy redirects, sitemap and robots where applicable, authenticated owner preview, and isolation of draft edits from the current public release. Keep menu inclusion separate from public visibility. Record migration status separately for the repository, local execution, CI, and the hosted project.
- [ ] Reconcile the six installed App Pages with the product scope. Calendar, Tasks, Board, Jobs, Fitness, and Assistant have design states, while the site Apps route still shows a coming-soon screen. Define each page's title, slug, owner access, public audience, and release state before enabling it. Check calendar consent and read-only public data, tasks completion by keyboard, board moves without dragging, and separation of public Jobs listings from the private tracker. Keep the approved Fitness Today behavior unless its scope changes. The existing Studio Assistant has its own enabled route.

Start with `apps/my-dev-studio/app/studio/sites/actions.ts`, the workspace and public route trees, and `apps/my-dev-studio/uitests/e2e/studio/pageforge/`. Close this track with desktop and phone evidence for draft, preview, release, and public output, plus a two-account isolation check. Record the preview deployment and commit with the results.

## 2. Close release and performance verification

**Already present.** The core route-to-action waves were implemented across profile, section and CV libraries, import, billing reads and assignment, account preference reads, and portfolio unlock. Request-level caching and narrower UI imports are present on inspected home and editor paths. Playwright already has desktop and mobile projects and a deterministic fixture layer.

- [ ] Check the migrated actions for signed-out and wrong-owner requests, stale saves, duplicate mutations, and upload size limits including the historical 3 MB case. Refresh stale billing browser tests to use the current action and UI flow. Preserve transport-specific routes for abortable job actions, PDF and export downloads, preference writes using `keepalive`, companion progress, public media, provider callbacks, webhooks, and cron.
- [ ] Reproduce desktop and mobile performance on the same recorded revision with cold and warm runs. Measure TTFB, LCP, transferred JavaScript, and key server requests for the public home and signed-in editor. Check that inactive editor controls stay lazy and that changes preserve visitor chat and access behavior. The old development timings were about 2.2 s for homepage application code and 2.8 s for the owner editor. Treat them as historical comparisons and report the new measurements with the environment.
- [ ] Establish a valid signed-in desktop and mobile baseline, including a second account. Verify worker and scenario isolation, fixture reset and API readiness before increasing CI concurrency. Keep visual runs separate, retain traces and screenshots on failure, and report repeated CI times and failure counts before claiming the speedup.

Start with `apps/my-dev-studio/app/api/`, `apps/my-dev-studio/uitests/e2e/studio/billing/`, and the Playwright configuration. A release record should include typecheck and build results, targeted tests, and browser evidence.

## 3. Finish the ChatGPT Job Hunter import rollout

**Already present.** The versioned import, preview and confirm flow, idempotent account-scoped writes, report history, and feature gate were implemented. An earlier targeted test run passed. That run only proved the signed-out redirect in the browser because the signed-in runner landed on the public welcome screen.

- [ ] Use a working signed-in preview to exercise paste, preview, confirm, and re-import on desktop and phone. Cover empty reports, the five/six-item boundary, malicious URLs, duplicate imports, and isolation between two accounts. Confirm that imported results remain unverified and unscored and generate no notifications or applications.
- [ ] Verify `20261121033000_chatgpt_job_import_reports.sql` at each applicable migration stage. Check the hosted rate-limit dependency and feature-gate behavior before requesting rollout approval. Capture test results and environment explicitly.

Use `docs/testing/manual/chatgpt-job-import.md` and the Studio Job Hunter browser spec as the starting points.

## 4. Finish the Figma product review and React parity

**Recorded baseline.** The December 7 product review covered Sections, Pages, App Pages, Template Pages, and Template App Pages. It recorded 241 canvas rows, 64 mapped V12 references, 47 rendered or played specimens, and 108 active sections with 68 Keep, 38 Improve, and two Blocked. Those are historical review counts. Use the existing approved originals and record each new decision against the exact node and viewport. [MyDevStudio Figma file](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio)

- [ ] **Create and editor.** Play through the corrected title-only and first-publication Figma prototype flows on desktop and phone. Keep product interface copy in `@shared/i18n` and authored template copy with the template. Verify the real editor's Preview, Sections, and Edit states on a phone, including focus, software keyboard, unsaved edits, and clear copy for Public versus In menu. Verify the linked desktop and mobile Visitor Chat compositions against the real public gates and behavior.
- [ ] **Templates and app pages.** Review the full page set, branding, artwork, navigation, and destinations for Portfolio, Olive & Ember, Fieldnotes, Wild Grove, Mellow, and Tallyboard before the wider catalog. Resolve the advertised page mismatches in Olive & Ember and Wild Grove, the blank Wild Grove product-detail thumbnail, and placeholder links in Mellow and Tallyboard. Preserve stable registry IDs. Mark incomplete pages and unsupported actions distinctly in the review. Assess App Pages against the contracts in §1.
- [ ] **Sections.** Keep the existing shared spacing primitives and finish the section-family and mixed-page checks. Obtain the missing 1440 Skills and Languages specimens. Verify page and nested spacing at 320, 390, 768, 1024, and 1440 px, with light/dark, Cyan, keyboard, 200% zoom, and reduced motion where applicable. Review explicit light overrides on Experience and YouTube, inherited Button and Tabs instances on CTA and Calendar Link, and the missing `SectionHeading` text and visibility bindings across its nine variants (start at `117:332`). Preserve approved section variants and keep Services’ existing card/list compatibility.
- [ ] **Foundations.** Resolve approved contrast fixes for Cyan Daily Tasks and the affected light Violet, Emerald, and Slate primary and muted text. Verify at least 4.5:1 for normal text in the affected states. Preserve the four shadow settings (`none`, `soft`, `medium`, `strong`) and verify saved values, SSR, and computed shadow geometry from `xs` through `2xl` at the default level. Preserve Georgia in React and the documented Source Serif 4 stand-in in Figma. Verify Background/Glow against approved placements. Keep the FolderStack alternative as a proposal until approved.

For each reviewed item record the design decision, exact Figma node or code/story, viewport, and remaining issue. Record design approval, React parity, and browser behavior separately. Apply design changes to approved scope only.

### Pages implementation evidence

The requested Pages batch was implemented in Figma. Existing Turkish specimens were restored to their pre-batch copy. The English Create card descriptions remain updated.

| Scope | Applied and verified in Figma |
| --- | --- |
| Title-only Create | The desktop and phone Create private draft controls link to blank private editor specimens 1076:18895 and 1076:19151. Native readback verified both destinations. The phone render shows one blank Home page and explicitly confirms that the draft is private. |
| Simulated publishing | Desktop and phone address screens link to dedicated first-publication reviews for the chosen two pages. Each review links to the corresponding existing live confirmation. The existing three-page review separately links to a three-page confirmation. Verified the native links, phone review and both phone confirmation states. |
| Visitor Chat | The 1440 and 375 frames use linked portfolio ChatWindow variants. The published header/footer slots remain in place. The visible privacy text limits answers to the published portfolio. Reviewed both renders and the reference unavailable/access states. |
| Examples proposal | Olive Kitchen, Fieldnotes, Wild Grove and Studio Mellow now use matching artwork on the two GPT proposal boards. All eight card artwork properties and both page renders were verified. Existing labels and card interactions remain intact. |
| English Create card descriptions | Aligned Alex Rivera, Fieldnotes and Wild Grove page-set copy with the pages shown in the reviewed Figma compositions. Verified the native labels and 1440 render. This describes the current design specimens. Registry availability is a separate check. |

The browser surface was unavailable and the Figma desktop presentation attempt timed out. Prototype destination verification is based on the saved interactions and rendered target frames. Live app behavior remains outside this batch.

## 5. Finish library reconciliation and Code Connect

**Recorded baseline.** The December 7 library review counted 387 active masters or sets, 59 archived records, and 877 icons tracked separately. It recorded 169 local template mappings (145 custom and 24 shadcn) and 281 named snippet references. An authenticated dry-run and Dev Mode readback were still open. The live Button, StudioButton, and CTABlock mappings had known older paths.

- [ ] Confirm eligible published masters and eligible unique public React exports from the current library and source. Report local parsing, published mappings, and variant coverage separately. Validate component ownership, property and nested-instance bindings, and dispositions for the 212 newly inventoried rows before relying on coverage counts.
- [ ] Resolve the Button pilot before expanding. Verify the StudioButton's 16 px loader in a real browser, an icon-only Button's nested icon and accessible name, and determinate Progress across Storybook, keyboard/accessibility, and Dev Mode. Review other foundations first, then Cards, Forms, Menus, Feedback, Layout, Display and Navigation, followed by Planning, Social, Studio, Chat, and the remaining section families.
- [ ] Run an authenticated dry-run after the local templates pass. With approval, publish the reviewed mappings and verify the exact Figma component ID, import path, snippet, properties, and variant behavior in Dev Mode. Keep the evidenced published count separate from local coverage. Rebuild only the evidence needed for the current batch from Figma, React, and Storybook.

## 6. Keep the Mezatonline shared UI proposals separate from the release

The audit recorded 20 candidates, with 10 existing equivalents, nine partial matches, and one product-specific pattern. This is a follow-up when explicitly prioritized.

- [ ] Confirm the approved candidates and then extend existing shared components where they fit. The proposals include semantic Banner and StatusIndicator, localized Lightbox controls and single-image layout, a localized CardGroup trigger with sparse metrics and stable IDs, opt-in PageHeader composition, and overlay or ghost/outline Card variants with accessible reveal behavior.
- [ ] Verify backward-compatible defaults, keyboard behavior, and English/Turkish controls in the affected apps. Keep auction-specific UI and business behavior in Mezatonline. Consider Code Connect after the React API is approved and illustrated.

### Shared Component Extraction & Migration

- [ ] Audit `packages/ui/src/sections/home-section`.
- [ ] Follow the approved component ownership defined in the Figma Design Library plan.
- [ ] Extract reusable components into their appropriate UI categories.
- [ ] Remove unnecessary Home prefixes.
- [ ] Parameterize content, actions and configuration.
- [ ] Keep route-specific logic and translations in the application.
- [ ] Update exports, consumers, stories and tests.
- [ ] Verify visual and behavioral parity.
