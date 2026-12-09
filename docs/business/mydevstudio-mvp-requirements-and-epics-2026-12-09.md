# MyDevStudio MVP Requirements and Epics

**Prepared:** 9 December 2026. **Status:** planning complete; implementation and release checks remain open.

**Editable home:** [MyDevStudio MVP Requirements and Completion Plan](https://app.notion.com/p/43031f7bdb56819b9421e7f4fde58579?pvs=204)

**Boards:** [Epic roadmap](https://app.notion.com/p/43031f7bdb56810ea57fe36d2ec3ca00?v=43131f7bdb56817b93ea000cefbcbfc5) · [MVP launch work](https://app.notion.com/p/5cc31f7bdb56828d806b81a055a07fc1?v=43131f7bdb568102a32b000cd4956333)

This export includes the product requirements, release acceptance matrix, all eight epic definitions and four new task specifications. The companion CSV maps all 128 task records. It is a dated scope addendum to the existing PRD and preserves broader requirements and original task histories.

## Start here

[MVP Release Acceptance and Evidence](https://app.notion.com/p/43031f7bdb56813aa0e4d7cffbe42e69) · [MVP Scope Map — Existing Backlog](https://app.notion.com/p/43031f7bdb56813ebd32fdafe6d056a1) · [MyDevStudio MVP Epics](https://app.notion.com/p/43031f7bdb56810ea57fe36d2ec3ca00) · [Devhub showcase](https://app.notion.com/p/5cc31f7bdb56828d806b81a055a07fc1)

The launch work view contains 54 existing tasks and four new gap tasks across the release stages. It is not a claim that all 58 are missing implementations or mandatory for the earliest pilot. Original task records and statuses are preserved.

## Eight launch epics

| Epic | Outcome | Release role |
| --- | --- | --- |
| [Access, Studio and first draft](https://app.notion.com/p/43131f7bdb5681189601d53df8971ce7) | A new or returning owner reaches the correct site and creates exactly one editable private draft without choosing a public handle first. | Public pilot |
| [Site assembly, manual editing and selected starters](https://app.notion.com/p/43131f7bdb56812ab475ffc59c5b458c) | An owner builds a coherent small site from blank or a curated starter and makes useful edits that survive save and reload. | Public pilot; advanced composition conditional |
| [Publication, public addresses and privacy boundaries](https://app.notion.com/p/43131f7bdb5681aaa0e0c9141154867e) | The owner deliberately releases approved content at a stable public address, and visitors can access only the intended release. | Public pilot; per-page audience before mixed privacy |
| [Approved content, reusable assets and compatibility](https://app.notion.com/p/43131f7bdb5681f8bd11fd0e73bef39d) | Pilot sites use accurate, permissioned content and assets while current portfolio/CV behavior remains intact. | Public pilot; import/export conditional on offer |
| [Reviewed AI assistance](https://app.notion.com/p/43131f7bdb5681e68ee2c6d8ea92e106) | An owner can obtain, review and apply a useful bounded AI proposal without losing facts, scope, ownership or revision safety. | Required before AI is enabled or advertised; manual pilot can precede |
| [Release confidence, capacity and operations](https://app.notion.com/p/43131f7bdb568113a259c2a3e6e4feff) | A known deployed revision supports the selected customer journey with meaningful verification, bounded costs and an exercised recovery path. | Public pilot |
| [Paid product and custom-domain readiness](https://app.notion.com/p/43131f7bdb56819e8a0fe7577c6cc878) | The customer can purchase the actual promised service, understand limits and maintain access to existing content through billing/domain changes. | Paid self-service; domain checks before domains are sold |
| [External pilot and next-product decision](https://app.notion.com/p/43131f7bdb5681e9a693dd77e64d4183) | Learn which reachable cohort values the result, how independently they can use it, and which subsequent work is justified. | Business validation; distinct from technical completion |

## New tasks added for uncovered gaps

- [Recruit the first pilot cohort and test a scoped offer](https://app.notion.com/p/43131f7bdb568184875cf1959c5cbab1)
- [Deliver and observe the first customer pilot sites](https://app.notion.com/p/43131f7bdb56812daae9d0e3eeb76173)
- [Verify commercial reuse rights for template code, designs and assets](https://app.notion.com/p/43131f7bdb568118a87ddf3560dd9d81)
- [Prepare explicit live billing activation after sandbox verification](https://app.notion.com/p/43131f7bdb56812fa7b5cc36c445cf6d)

The new tasks are Not started and the epics are Planned. No implementation or provider check was completed by creating this plan.

**MVP completion plan, prepared ****2026-12-09****.** MyDevStudio remains a website creation product. PageForge lets an owner turn approved content into an editable, responsive site, publish deliberately and update safely. This dated addendum defines the next releasable increments; the wider platform requirements remain in the original PRD.

## Decision and planning baseline

The product is prelaunch with no external users, customer sites or paying customers, as confirmed by Yusuf. The first customer hypothesis is independent professionals with a current client-facing website need. An agency delivery cohort is an alternative experiment, measured separately. The product schema and onboarding must remain general rather than hardcoding an unvalidated segment.

The current source audit is pinned to [devhub-showcase 9f812fff](https://github.com/yusufyilmz/devhub-showcase/commit/9f812fff458e3c83326944ce87f57fe473a50705). Much of the editor, document, draft/release and ownership foundation already exists. Current Notion statuses are not reliable evidence that code is absent. Implementation work must refresh main, read root/scoped [AGENTS.md](http://AGENTS.md) and reconcile current source before choosing fixes.

Sources of truth: [MyDevStudio Product Requirements and Rollout Plan](https://app.notion.com/p/42b31f7bdb5681bfa0afc50523907a8a), [V12 engineering handoff and repository map](https://app.notion.com/p/42c31f7bdb56814a8bf5c33f12a9e35d), [Devhub showcase](https://app.notion.com/p/5cc31f7bdb56828d806b81a055a07fc1) and approved newer Page Creation & Editing tasks. The design file was only inventoried during research; current frames and live provider behavior remain unverified.

## What counts as an MVP

| Milestone | Required outcome | Boundary |
| --- | --- | --- |
| M0 — Private alpha | In an authorized test environment, one owner creates a title-only draft, builds Home plus another page, edits, saves/reloads, previews, publishes and safely updates/withdraws/restores. A second account and an anonymous visitor cannot access private draft data. | Uses fictional or explicitly approved test content. This is engineering evidence, not customer validation. |
| M1 — Invited public-only pilot | M0 plus a known deployed revision, approved real content, an explicit site-wide public release, useful visitor action, basic support/recovery and applicable quota checks. | Every nonarchived page included in the release is approved public content. Mixed public/private pages and private installed apps are not offered. |
| M2 — Paid self-service launch | M1 plus a specific offer, sandbox billing evidence, deliberate live-mode readiness, correct entitlements, support/cancellation/data handling and operating cost visibility. | AI and domains pass their own capability gates if included. An assisted-service payment does not certify automated subscription readiness. |

**AI gate:** AI is optional to use. It can be enabled or advertised only after a real configured-provider evaluation. Current supported generic proposals are hero/text/CTA. Manual editing remains usable during provider failure. Broader layout AI follows the existing page-model work.

**Audience gate:** A public-only pilot does not complete PFG-033. Mixed public/private sites, selective page withdrawal and private app projections require its full audience checks across routes, aliases, navigation, discovery and assets.

**Completion has two separate meanings:** engineering readiness is the set of passing applicable release checks; business evidence is observed customer use, commitments and economics. Finishing a document, merging code or receiving a positive interview does not establish both.

## Users and core journey

The owner starts or resumes the intended site, creates a draft from a title or an optional starter, brings approved content, edits supported sections, saves, previews and reviews the complete publication scope. A visitor opens the published site and completes its intended contact, download or external booking action. A returning owner makes a later change without altering live content until the next reviewed publication.

The operator can identify the deployed commit and published revision, observe meaningful failures, pause writes/publication and recover a known-good release. An unrelated signed-in account has no private access merely because it can discover a route or ID.

## Scope decisions

| Include in the first public-only pilot | Conditional capability | Later platform work |
| --- | --- | --- |
| Title-only creation, stable IDs, sign-in return, site/page management | Actual AI proposals after provider proof | Optional Calendar, Tasks, Fitness, Board, Assistant and Jobs app pages |
| Existing registered section editing and selected supported layouts | Custom domains when verified and included in the offer | Agency organizations, collaboration and delegated site ownership |
| Two or three purposeful compositions from existing licensed starters | Reviewed import/export when advertised | Marketplace, broad template SEO and affiliate systems |
| Save/reload, conflict/retry handling, shared preview/rendering | Nested groups/sticky composition when a selected page needs them | Arbitrary code/app generation and AI parity with every Figma section |
| Explicit whole-site publication, public handles, withdrawal/restore | Per-page privacy before any mixed-audience promise | Video conversion, motion and other expression options without a demonstrated need |
| Approved content/media, working visitor action, mobile/keyboard use | Automated payment only after M2 requirements | Full translation rollout after core work as already directed |

Existing portfolio/CV and tool entry points must remain compatible. The pilot does not require redesigning every existing surface. Preserve semantic tokens, shared components, package exports and one document/renderer architecture.

## Functional requirements

Each requirement below identifies existing owners of the work. A linked task may contain a broader scope than this milestone; record partial evidence without marking the full task complete prematurely.

| ID | Requirement and acceptance | Existing ownership |
| --- | --- | --- |
| MVP-R01 | **Start with one private draft.** Title alone creates the first site/homepage or one page in the selected site; duplicate requests do not create unintended copies; stable IDs identify the edit route; handle/publication decisions can follow later. | [Build the blank Site Builder and page management](https://app.notion.com/p/42831f7bdb5681e1b78fde5a0e6ee89b), [Add a Studio home and connect the site and portfolio editors](https://app.notion.com/p/42b31f7bdb568110adb6ecad4d458b72), [Create a draft page and open its editor](https://app.notion.com/p/42b31f7bdb5681619eb8c078a70b046f) |
| MVP-R02 | **Preserve sign-in intent and site context.** A signed-out owner returns to the requested eligible creation/edit flow after sign-in; title and site context survive; a user cannot return into another owner's draft. | [Make the MyDevStudio homepage a PageForge entry point](https://app.notion.com/p/42b31f7bdb5681fca60ce686bdb7de8e), [Add a Studio home and connect the site and portfolio editors](https://app.notion.com/p/42b31f7bdb568110adb6ecad4d458b72), [Create a draft page and open its editor](https://app.notion.com/p/42b31f7bdb5681619eb8c078a70b046f), [V12 · Sign in and resume](https://app.notion.com/p/42c31f7bdb5681299090e22e70c938a8), [V12 · Create page](https://app.notion.com/p/42c31f7bdb568138941df8b88ea6b688) |
| MVP-R03 | **Offer useful optional starters.** Curate two or three purposeful compositions from existing licensed assets; they create editable documents with appropriate sample content; blank creation remains available; no mandatory questionnaire. | [Apply versioned site, page and section templates](https://app.notion.com/p/42831f7bdb568116a151ddb00b2bc5e0), [Build the four pilot site starters](https://app.notion.com/p/42831f7bdb5681b8a091d90501065a65), [Document and verify the template pilot](https://app.notion.com/p/42831f7bdb568144a79dea20a18e7f62), [Create a draft page and open its editor](https://app.notion.com/p/42b31f7bdb5681619eb8c078a70b046f), [V12 · Choose a template](https://app.notion.com/p/42c31f7bdb56812ea871d22a439e51a4), [V12 · Template library](https://app.notion.com/p/42c31f7bdb5681e5bbdef4a284ef0d8e) |
| MVP-R04 | **Edit supported sections manually.** Add, edit, reorder, duplicate and remove supported section kinds/variants; input errors explain recovery; one valid document model drives editing and rendering. Five generic kinds and current supported layouts form the baseline, not the entire design inventory. | [Define versioned site, page and section JSON](https://app.notion.com/p/42831f7bdb56818594a6fad4d1050a44), [Save page and section edits atomically](https://app.notion.com/p/42831f7bdb5681b0a65dd29d88eeeff8), [Render registered sections with shared page composition](https://app.notion.com/p/42831f7bdb56817b9f57c3a24faf3029), [Build the manual Page Builder and owner preview](https://app.notion.com/p/42831f7bdb568197a7c4fd1c56422b1f), [V12 · PageForge editor](https://app.notion.com/p/42c31f7bdb5681b68efaf80f95df3657) |
| MVP-R05 | **Save reliably and handle conflicts.** Saved content survives reload and return visits; save state is visible; interrupted/retried requests are safe; stale revisions do not silently overwrite newer work; no partial operation batch is committed. | [Create owner-scoped JSONB tables and repositories](https://app.notion.com/p/42831f7bdb56815a9d90d14051ed31d0), [Save page and section edits atomically](https://app.notion.com/p/42831f7bdb5681b0a65dd29d88eeeff8), [Build the manual Page Builder and owner preview](https://app.notion.com/p/42831f7bdb568197a7c4fd1c56422b1f), [Verify the blank two-page build and publish journey](https://app.notion.com/p/42831f7bdb5681cbbfe3e2afd08f58ae) |
| MVP-R06 | **Preview the actual document.** Owner preview uses the same content and supported renderer as publication; device preview changes the viewing frame rather than authored layout data; drafts remain access-controlled. | [Render registered sections with shared page composition](https://app.notion.com/p/42831f7bdb56817b9f57c3a24faf3029), [Build the manual Page Builder and owner preview](https://app.notion.com/p/42831f7bdb568197a7c4fd1c56422b1f), [Verify the blank two-page build and publish journey](https://app.notion.com/p/42831f7bdb5681cbbfe3e2afd08f58ae), [V12 · Private page preview](https://app.notion.com/p/42c31f7bdb56810cb1fdfcb4b879b17d), [Make device preview and canvas zoom independent of authored size](https://app.notion.com/p/43031f7bdb5681988f91d1b34c23f17b) |
| MVP-R07 | **Publish an explicit reviewed release.** Review names the site, revision and complete included page set. Pilot is clearly public-only/site-wide. Publishing requires owner intent; stale/failed publication preserves the previous live release. Post-publication draft edits do not change the live release. | [Publish and withdraw immutable site releases](https://app.notion.com/p/42831f7bdb5681119cf6d4a5e8f039f1), [Verify the blank two-page build and publish journey](https://app.notion.com/p/42831f7bdb5681cbbfe3e2afd08f58ae), [Document and verify the template pilot](https://app.notion.com/p/42831f7bdb568144a79dea20a18e7f62), [Add public and private visibility controls to each page](https://app.notion.com/p/42b31f7bdb568106982fd4ad85517644), [V12 · Review and publish](https://app.notion.com/p/42c31f7bdb568171ae36c5b8a4aba069) |
| MVP-R08 | **Reach a working public site.** A claimed handle resolves the published homepage and at least one additional authored page; reserved/colliding paths fail safely; navigation only points to intended reachable public content; site title/description and canonical URL are correct for the pilot. | [Set routing, ownership and release boundaries](https://app.notion.com/p/42831f7bdb568134a15cf1b7af35486d), [Publish and withdraw immutable site releases](https://app.notion.com/p/42831f7bdb5681119cf6d4a5e8f039f1), [Add media approval, canonical URLs and redirects](https://app.notion.com/p/42831f7bdb56817db9d5f8ba47b1f267), [Define and enforce the shared public handle namespace](https://app.notion.com/p/42b31f7bdb5681d5bad8fd1337db67e5), [Serve published PageForge sites at clean handle URLs](https://app.notion.com/p/42b31f7bdb56815cbff8eae0a10b16fb), [V12 · Choose a public handle](https://app.notion.com/p/42c31f7bdb568182b70dc7f5a68419fa) |
| MVP-R09 | **Use approved media and content.** Supported media belongs to or is approved by the owner; published assets work and have meaningful text alternatives where relevant; private/draft media access follows its access contract; owner facts, metrics and testimonials are not fabricated. | [Add media approval, canonical URLs and redirects](https://app.notion.com/p/42831f7bdb56817db9d5f8ba47b1f267), [Document and verify the template pilot](https://app.notion.com/p/42831f7bdb568144a79dea20a18e7f62), [Generate editable site and section proposals with PageForge AI](https://app.notion.com/p/42831f7bdb56815fb3b0e40f8f74cbcd), [Verify assistant preview, cost and failure behavior](https://app.notion.com/p/42831f7bdb5681a7b9e6fcec62baa939) |
| MVP-R10 | **Complete one visitor action.** The site's chosen contact, download or external booking destination works on the deployed public site. External services are acceptable; no owned CRM, calendar or checkout system is required solely for this action. | [Add media approval, canonical URLs and redirects](https://app.notion.com/p/42831f7bdb56817db9d5f8ba47b1f267), [Document and verify the template pilot](https://app.notion.com/p/42831f7bdb568144a79dea20a18e7f62) |
| MVP-R11 | **Recover or remove a publication.** Owner can withdraw the site and restore a valid previous release; public routes, aliases/caches and discovery behave consistently with the supported scope; drafts remain available to the authorized owner. | [Publish and withdraw immutable site releases](https://app.notion.com/p/42831f7bdb5681119cf6d4a5e8f039f1), [Verify the blank two-page build and publish journey](https://app.notion.com/p/42831f7bdb5681cbbfe3e2afd08f58ae), [Add media approval, canonical URLs and redirects](https://app.notion.com/p/42831f7bdb56817db9d5f8ba47b1f267), [Prepare observability, reporting and beta rollout](https://app.notion.com/p/42831f7bdb5681fb9176ff78c9f7f224) |
| MVP-R12 | **Enforce ownership independently of navigation.** Owner identity is checked server-side for read/write/preview operations. A second account and anonymous visitor cannot access private draft content or execute mutations. Hiding a link never counts as privacy. | [Create owner-scoped JSONB tables and repositories](https://app.notion.com/p/42831f7bdb56815a9d90d14051ed31d0), [Verify the blank two-page build and publish journey](https://app.notion.com/p/42831f7bdb5681cbbfe3e2afd08f58ae), [Add public and private visibility controls to each page](https://app.notion.com/p/42b31f7bdb568106982fd4ad85517644), [Verify the phased MyDevStudio rollout and preserve visual parity](https://app.notion.com/p/42b31f7bdb568189952cc0338373f28d) |
| MVP-R13 | **Preserve existing products and URLs.** Existing portfolio/CV, supported public aliases, visitor chat and private tool entry points retain working paths and access behavior; no unapproved bulk migration or replacement of a live homepage. | [Set routing, ownership and release boundaries](https://app.notion.com/p/42831f7bdb568134a15cf1b7af35486d), [Define and enforce the shared public handle namespace](https://app.notion.com/p/42b31f7bdb5681d5bad8fd1337db67e5), [Serve published PageForge sites at clean handle URLs](https://app.notion.com/p/42b31f7bdb56815cbff8eae0a10b16fb), [Connect Assistant, Calendar, and Board to handle-scoped workspaces](https://app.notion.com/p/42b31f7bdb5681b7a960e5210e738648), [Connect MyFitness under the owner's personal handle](https://app.notion.com/p/42b31f7bdb5681ad9922c897643de263), [Verify the phased MyDevStudio rollout and preserve visual parity](https://app.notion.com/p/42b31f7bdb568189952cc0338373f28d), [V12 · Personal portfolio](https://app.notion.com/p/42c31f7bdb5681a18a23c5c59f2f74ca), [V12 · Public CV](https://app.notion.com/p/42c31f7bdb5681dd97a5f308306dfbed), [V12 · Portfolio editor](https://app.notion.com/p/42c31f7bdb5681619adcd6373500b680), [V12 · CV editor](https://app.notion.com/p/42c31f7bdb56818f9ef7e5ddcd734abd) |
| MVP-R14 | **Offer bounded AI safely when enabled.** Current hero/text/CTA scope is explicit; proposed text/operations are schema-valid, factual gaps are surfaced, user reviews before applying, and stale or invalid changes are rejected. Provider failure/cancellation does not destroy manual work or block manual editing. | [Generate editable site and section proposals with PageForge AI](https://app.notion.com/p/42831f7bdb56815fb3b0e40f8f74cbcd), [Verify assistant preview, cost and failure behavior](https://app.notion.com/p/42831f7bdb5681a7b9e6fcec62baa939), [V12 · PageForge Assistant](https://app.notion.com/p/42c31f7bdb5681619b16f6f778ef0603), [Generate typed page creation and page revision proposals with AI](https://app.notion.com/p/43031f7bdb56810498a1e0e891f3ddab), [Review, apply and undo an AI layout proposal in the editor](https://app.notion.com/p/43031f7bdb5681889617d8b066030c94) |
| MVP-R15 | **Explain real usage limits.** Applied capacity/AI limits match the chosen offer; retries/concurrent calls do not bypass or incorrectly consume limits; reaching a limit preserves content and gives a useful recovery path. | [Enforce Free and Premium capacity on all write paths](https://app.notion.com/p/42831f7bdb5681408ebede6d5fd627fe), [Prepare observability, reporting and beta rollout](https://app.notion.com/p/42831f7bdb5681fb9176ff78c9f7f224), [Verify assistant preview, cost and failure behavior](https://app.notion.com/p/42831f7bdb5681a7b9e6fcec62baa939) |
| MVP-R16 | **Keep lifecycle and commercial state understandable.** Owners can distinguish draft, saved, published and pending changes; paid capabilities show actual eligibility; no live payment is presented as available while only test billing is configured. | [Build the manual Page Builder and owner preview](https://app.notion.com/p/42831f7bdb568197a7c4fd1c56422b1f), [Publish and withdraw immutable site releases](https://app.notion.com/p/42831f7bdb5681119cf6d4a5e8f039f1), [Enforce Free and Premium capacity on all write paths](https://app.notion.com/p/42831f7bdb5681408ebede6d5fd627fe), [Verify Stripe upgrades and downgrade behavior](https://app.notion.com/p/42831f7bdb5681e3b6f4d129e5c09484), [V12 · Billing](https://app.notion.com/p/42c31f7bdb568155b761c2d98fe39ac2) |

## Quality and operating requirements

1. **Usable rendering:** selected owner and visitor flows work on representative phone/tablet/desktop widths, text scaling and keyboard navigation. Provide visible focus, meaningful labels, actionable errors and logical reading order. Draggable actions need a keyboard alternative. Verify actual rendered screens.
2. **Data and release safety:** no silent saved-work loss, cross-owner access, unreviewed live publication or mutation of a known-good release. Failed requests retain recoverable input and expose a clear next action.
3. **One implementation:** use shared tokens, registered sections and renderer paths. Keep Studio and published-site theme settings distinct. The five generic section kinds and four existing layouts are the baseline, not a claim of full design-library parity.
4. **Known deployment:** record the deployed commit, relevant migrations/configuration and actual check results. Classify failing browser cases into fixture/setup issues, obsolete expectations and product regressions. Use a small critical-journey release criterion; general code-quality checks do not become new deployment blockers.
5. **Compatibility:** current source and newer approved tasks take precedence over stale notes. Any new document model ships compatible readers before writers and preserves existing drafts/releases.
6. **Operating visibility:** reuse current flags/events, basic error and availability monitoring, a support contact and a tested withdrawal/restore runbook. Do not log raw customer content, prompts, credentials or payment secrets.
7. **Measured performance and costs:** measure real edited pages and media, fix material loading/interaction regressions and record per-success AI/support costs. This plan does not claim measured performance scores or an availability SLO.
8. **Locale:** preserve typed catalogs and separate interface language from authored-content language. The first audience's working language must be usable; the fuller translation rollout follows core work.

## Existing plans and dependency rules to preserve

- [Build the blank Site Builder and page management](https://app.notion.com/p/42831f7bdb5681e1b78fde5a0e6ee89b) already owns basic site creation, page management, home, navigation and theme. [Apply versioned site, page and section templates](https://app.notion.com/p/42831f7bdb568116a151ddb00b2bc5e0) owns site-template page selection and ID remapping. Do not create a duplicate Site Creation foundation epic.
- [Verify Stripe upgrades and downgrade behavior](https://app.notion.com/p/42831f7bdb5681e3b6f4d129e5c09484) precedes full completion of [Prepare observability, reporting and beta rollout](https://app.notion.com/p/42831f7bdb5681fb9176ff78c9f7f224); [Verify custom domain ownership and hosted fallback](https://app.notion.com/p/42831f7bdb5681f2a3a2e1d5900394f2) depends on that rollout work. An earlier unpaid pilot can record the operational subset of PFG-017 as partial evidence. It does not waive the full dependency or mark the ticket Done.
- A selected starter subset does not complete the original four-starter scope in [Build the four pilot site starters](https://app.notion.com/p/42831f7bdb5681b8a091d90501065a65) and [Document and verify the template pilot](https://app.notion.com/p/42831f7bdb568144a79dea20a18e7f62). The broader app/language criteria in [Verify the phased MyDevStudio rollout and preserve visual parity](https://app.notion.com/p/42b31f7bdb568189952cc0338373f28d) also remain outstanding after a narrower pilot.
- [Add public and private visibility controls to each page](https://app.notion.com/p/42b31f7bdb568106982fd4ad85517644) remains the approved per-page privacy contract. Preserve the Calendar-first optional-app sequence after shared audience and projection foundations.
- PFG-107–124 remains the canonical advanced Page Creation & Editing plan. PFG-117 supplies end-to-end proof when that model ships; PFG-118/119 follows it for expanded AI operations. Select the needed scope without rewriting the epic or claiming all advanced options are baseline launch gates.
- Preserve the approved seven-section homepage order and five example types. Clearer positioning is a copy/prominence hypothesis to reconcile within [V12 · MyDevStudio home](https://app.notion.com/p/42c31f7bdb56811b8dc3d8bfa2e8b7a4) and its design reference, not permission to delete or rearrange approved design work.
- No existing task status, original Epic field, assignee, deadline or acceptance history is changed by this planning addendum.

## Epic completion and evidence

The eight launch epics coordinate existing tickets. Their original task pages remain the implementation records. Each epic names its objective, current evidence, core tasks, conditional work, dependencies and measurable finish line. Its task board is a filtered view of the existing backlog.

For every applicable release check record: environment, deployed commit, actors, steps, expected result, actual result, evidence link and date. Use Not run, Pass, Fail, Blocked or Not applicable with reason. Keep source presence, fixture verification, provider verification and deployed/customer observation separate.

A launch milestone requires all applicable checks to pass and no unresolved critical ownership/privacy, destructive data-loss or core publication failure. Other defects need visible impact and a deliberate deferral. No feature or epic is marked implemented/verified merely because these pages were created.

## Customer validation plan

Start discovery while engineering verification proceeds. Aim to investigate approximately ten qualified prospects in one cohort and a concrete scoped offer. Three paid commitments is a proposed decision rule, not a market conversion benchmark. Deliver around five real approved sites if the cohort proceeds; observe a necessary edit without coaching. Four of five finishing within ten minutes is a proposed usability target, not organic retention.

Record founder hours, customer active time, waiting/revisions, support, operating costs and continued use separately. Continued public use, relevant sharing, voluntary payment and an agency's next suitable project can matter more than frequent editing. A negative discovery result is valid evidence and should produce a decision, not invented customer enthusiasm.

Use [Prioritize platform integrations from measured usage](https://app.notion.com/p/42831f7bdb5681e7a535cfa33b469565) for the next expansion decision. An assisted-service purchase validates that service; self-service demand requires independent-use evidence. The first segment, permanent price, domain inclusion, budget and capacity remain decisions to validate rather than commitments inferred from earlier discussion.

## Execution order

1. Reconcile current source and the actual deployed revision, identify the pilot's exact enabled capabilities and record the evidence gaps. Start customer discovery and exact asset inventory in parallel.
2. Verify/fix access, first draft, site assembly, manual editing and safe publication using existing tasks. Run the blank two-page journey before enlarging the starter set.
3. Verify approved real-content output, compatibility, applicable quotas and the operating/recovery subset. Release M1 only when its checks pass.
4. Enable AI only after its provider gate. Prepare Stripe sandbox checks in parallel where useful; live billing and any sold domain capability follow their full prerequisites.
5. Observe the customer pilots, delivery economics and independent updates. Productize the repeated valuable limitation; activate advanced composition or an optional app only with a specific reason.

## First implementation session

Start with [Audit and reconcile existing page builder work](https://app.notion.com/p/42831f7bdb568156be07e60d5d0b291e), [Verify the blank two-page build and publish journey](https://app.notion.com/p/42831f7bdb5681cbbfe3e2afd08f58ae) and the relevant evidence subset of [Prepare observability, reporting and beta rollout](https://app.notion.com/p/42831f7bdb5681fb9176ff78c9f7f224): refresh main, read [AGENTS.md](http://AGENTS.md), identify deployed revision, classify current browser failures, and select the smallest core-journey fixes. Preserve unrelated work and update existing task verification notes with executed evidence. Do not infer completion from old status labels.

This request creates requirements and planning records. Repository implementation, customer outreach, production migrations, publishing, live billing and deployment are separate execution actions governed by the user's existing authorization rules.

[MVP Release Acceptance and Evidence](https://app.notion.com/p/43031f7bdb56813aa0e4d7cffbe42e69)

[MVP Scope Map — Existing Backlog](https://app.notion.com/p/43031f7bdb56813ebd32fdafe6d056a1)

[MyDevStudio MVP Epics](https://app.notion.com/p/43031f7bdb56810ea57fe36d2ec3ca00)

- Release acceptance and evidence

Main plan: [MyDevStudio MVP Requirements and Completion Plan](https://app.notion.com/p/43031f7bdb56819b9421e7f4fde58579).

**Planning matrix. Every row starts Not run for the next candidate release.** Previous source and remote CI evidence is context; this page does not claim new test execution. Select applicable rows from the exact promised capability and attach real evidence.

## How to use this matrix

Use owner A, unrelated authenticated user B and a fresh anonymous browser. Begin with fictional/disposable content in an authorized environment. Record the deployed commit, relevant migrations/configuration, steps, expected and actual results, evidence URL and check date.

Core public-only pilot checks: REL-01–06, REL-08–10, REL-15–16, plus REL-11 when capacity limits apply. REL-07 gates mixed privacy/private app pages; REL-12 gates enabled or advertised AI; REL-13 gates automated paid subscriptions; REL-14 gates custom domains. No skipped capability check may be reported as Pass.

## Acceptance matrix

| Check | Applicability and pass condition | Existing tickets | Current result |
| --- | --- | --- | --- |
| REL-01 | **Every external pilot.** **Known environment.** Record the exact deployed Studio commit and successfully load owner and visitor routes. Explain any mismatch from the audited source. Fix the upload-rate failure or other deployment cause through the approved deployment workflow. A successful build or Storybook deployment does not satisfy this check. | [Prepare observability, reporting and beta rollout](https://app.notion.com/p/42831f7bdb5681fb9176ff78c9f7f224), [Verify the phased MyDevStudio rollout and preserve visual parity](https://app.notion.com/p/42b31f7bdb568189952cc0338373f28d) | Not run |
| REL-02 | **Every external pilot.** **Ownership.** A can create/read/edit their draft. B and anonymous callers cannot read or mutate A's draft, preview, raw document endpoints or draft-only media. Server identity, owner filters and hosted RLS are checked, not inferred from client UI hiding. Changing route IDs does not cross ownership. | [Create owner-scoped JSONB tables and repositories](https://app.notion.com/p/42831f7bdb56815a9d90d14051ed31d0), [Verify the blank two-page build and publish journey](https://app.notion.com/p/42831f7bdb5681cbbfe3e2afd08f58ae) | Not run |
| REL-03 | **Every external pilot.** **Creation and retries.** A title creates one private draft and opens the editor. Sign-in preserves the intended site/title. Repeating the same request after an interrupted response returns the existing result rather than another draft. Handle selection and optional templates do not become mandatory upfront steps. | [Build the blank Site Builder and page management](https://app.notion.com/p/42831f7bdb5681e1b78fde5a0e6ee89b), [Create a draft page and open its editor](https://app.notion.com/p/42b31f7bdb5681619eb8c078a70b046f), [Verify the blank two-page build and publish journey](https://app.notion.com/p/42831f7bdb5681cbbfe3e2afd08f58ae) | Not run |
| REL-04 | **Every external pilot.** **Save and recovery.** Add/edit/reorder/duplicate/remove supported sections, save and reload. The same document remains. Reject a stale revision without silently overwriting current work. A failed operation does not leave a partial edit. Show failed/unsaved state clearly, retain recoverable user input and give a retry or reload path. | [Save page and section edits atomically](https://app.notion.com/p/42831f7bdb5681b0a65dd29d88eeeff8), [Build the manual Page Builder and owner preview](https://app.notion.com/p/42831f7bdb568197a7c4fd1c56422b1f), [Verify the blank two-page build and publish journey](https://app.notion.com/p/42831f7bdb5681cbbfe3e2afd08f58ae) | Not run |
| REL-05 | **Every external pilot.** **Immutable publication.** Publish reviewed revision R1, observe it anonymously, then save draft R2. Anonymous output remains R1 until an explicit reviewed publish. Reject stale publication. Simulate a publish failure; the last known-good release remains served. | [Publish and withdraw immutable site releases](https://app.notion.com/p/42831f7bdb5681119cf6d4a5e8f039f1), [Verify the blank two-page build and publish journey](https://app.notion.com/p/42831f7bdb5681cbbfe3e2afd08f58ae) | Not run |
| REL-06 | **Early public-only pilot.** **Explicit scope.** Every nonarchived page included in a site-wide release is listed/reviewable and contains approved public content. UI does not promise that a page is withheld merely because it is absent from navigation. Private app/source data is excluded. Do not describe this limited phase as completing PFG-033. | [Publish and withdraw immutable site releases](https://app.notion.com/p/42831f7bdb5681119cf6d4a5e8f039f1), [Add public and private visibility controls to each page](https://app.notion.com/p/42b31f7bdb568106982fd4ad85517644), [Document and verify the template pilot](https://app.notion.com/p/42831f7bdb568144a79dea20a18e7f62) | Not run |
| REL-07 | **General MVP when mixed audience is offered; all private app rollout.** **Per-page audience.** New page starts private; owner publishes, makes private and republishes an individual page. Verify canonical URL, previous alias, translation, custom host if enabled, navigation, sitemap/discovery and associated private-only assets for B and anonymous. A public page hidden from the menu stays directly accessible. Making the homepage private has a valid replacement or explicit site-withdrawal path. | [Add public and private visibility controls to each page](https://app.notion.com/p/42b31f7bdb568106982fd4ad85517644), [Add media approval, canonical URLs and redirects](https://app.notion.com/p/42831f7bdb56817db9d5f8ba47b1f267), [Serve published PageForge sites at clean handle URLs](https://app.notion.com/p/42b31f7bdb56815cbff8eae0a10b16fb), [Verify the phased MyDevStudio rollout and preserve visual parity](https://app.notion.com/p/42b31f7bdb568189952cc0338373f28d) | Not run |
| REL-08 | **Every external pilot.** **Withdraw and restore.** Owner/operator actions follow intended permissions. Withdrawal removes access through all applicable released routes and verified cache behavior; record propagation. Restoring an approved previous release returns the expected snapshot. Pausing writes or publishing preserves existing healthy releases. Recovery instructions identify the responsible action and evidence. | [Publish and withdraw immutable site releases](https://app.notion.com/p/42831f7bdb5681119cf6d4a5e8f039f1), [Verify the blank two-page build and publish journey](https://app.notion.com/p/42831f7bdb5681cbbfe3e2afd08f58ae), [Prepare observability, reporting and beta rollout](https://app.notion.com/p/42831f7bdb5681fb9176ff78c9f7f224) | Not run |
| REL-09 | **Every external pilot.** **Useful visitor result.** A real edited Home/About or selected starter is coherent on small and large screens. Every visible contact/download/booking action works; media, metadata, canonical URL and redirects match the release. Critical editing and publishing actions work by keyboard with visible focus and labels. Review Studio and published themes separately against the approved design; do not claim all portfolio palettes exist in generic PageForge. | [Verify the blank two-page build and publish journey](https://app.notion.com/p/42831f7bdb5681cbbfe3e2afd08f58ae), [Add media approval, canonical URLs and redirects](https://app.notion.com/p/42831f7bdb56817db9d5f8ba47b1f267), [Document and verify the template pilot](https://app.notion.com/p/42831f7bdb568144a79dea20a18e7f62), [Capture the existing visual baseline and define shared navigation patterns](https://app.notion.com/p/42b31f7bdb5681a393d8fc3a96690768), [Verify the phased MyDevStudio rollout and preserve visual parity](https://app.notion.com/p/42b31f7bdb568189952cc0338373f28d) | Not run |
| REL-10 | **Every external pilot.** **Compatibility.** Relevant existing portfolio/CV, signed-in entry and published routes continue to work. A change to generic PageForge does not silently replace the existing portfolio or CV route. Record only the compatibility journeys affected by the release. | [Verify the blank two-page build and publish journey](https://app.notion.com/p/42831f7bdb5681cbbfe3e2afd08f58ae), [Serve published PageForge sites at clean handle URLs](https://app.notion.com/p/42b31f7bdb56815cbff8eae0a10b16fb), [Connect Assistant, Calendar, and Board to handle-scoped workspaces](https://app.notion.com/p/42b31f7bdb5681b7a960e5210e738648), [Verify the phased MyDevStudio rollout and preserve visual parity](https://app.notion.com/p/42b31f7bdb568189952cc0338373f28d) | Not run |
| REL-11 | **Any capacity or paid-entitlement promise.** **Quotas.** Confirm consistent site/page/media allocation for create/import/duplicate/restore and pending media. Two independent PostgreSQL sessions competing for the last slot produce one allocation and one capacity rejection. Retried requests do not double count. Downgrade preserves existing drafts/live URLs and allows intended editing while restricting additions. Existing local evidence does not substitute for the missing independent-session race. | [Enforce Free and Premium capacity on all write paths](https://app.notion.com/p/42831f7bdb5681408ebede6d5fd627fe) | Not run |
| REL-12 | **AI enabled or advertised.** **Configured AI.** Exercise the actual allowed provider in a disposable environment. Preview a supported proposal, reject it, revise/retry, apply to the expected draft revision and recover from failure/cancellation. Unsupported components and stale targets are rejected. No live publication occurs automatically. Record token/cost/latency and total failed/retried consumption without storing raw prompts, credentials or customer content in logs. Basic manual editing remains usable when AI is unavailable. | [Generate editable site and section proposals with PageForge AI](https://app.notion.com/p/42831f7bdb56815fb3b0e40f8f74cbcd), [Verify assistant preview, cost and failure behavior](https://app.notion.com/p/42831f7bdb5681a7b9e6fcec62baa939), [Generate typed page creation and page revision proposals with AI](https://app.notion.com/p/43031f7bdb56810498a1e0e891f3ddab), [Review, apply and undo an AI layout proposal in the editor](https://app.notion.com/p/43031f7bdb5681889617d8b066030c94) | Not run |
| REL-13 | **Automated paid self-service.** **Billing lifecycle.** In Stripe test mode verify checkout, webhook delivery/replay, entitlement display/API agreement, failed payment, cancellation and downgrade with content preserved. Then complete a separate explicit live-mode launch requirement: the current test-only guard must not be bypassed casually. Paid status comes from verified provider events; mocks and manual client flags cannot certify it. | [Verify Stripe upgrades and downgrade behavior](https://app.notion.com/p/42831f7bdb5681e3b6f4d129e5c09484), [Enforce Free and Premium capacity on all write paths](https://app.notion.com/p/42831f7bdb5681408ebede6d5fd627fe) | Not run |
| REL-14 | **Custom domains included in the offer.** **Domains.** Use an authorized disposable domain to verify ownership, uniqueness/conflicting claim rejection, real DNS/TLS, intended site resolution, canonical URLs, detachment/downgrade and hosted fallback. A domain must not resolve another tenant or an unverified claim. If omitted from the pilot, clearly state the hosted URL offer. | [Verify custom domain ownership and hosted fallback](https://app.notion.com/p/42831f7bdb5681f2a3a2e1d5900394f2), [Add media approval, canonical URLs and redirects](https://app.notion.com/p/42831f7bdb56817db9d5f8ba47b1f267), [Prepare observability, reporting and beta rollout](https://app.notion.com/p/42831f7bdb5681fb9176ff78c9f7f224) | Not run |
| REL-15 | **Every external pilot.** **Operations.** Trace a synthetic create/publish/withdraw event without authored content. Demonstrate write/publish pause and recovery. Basic availability/error visibility, support contact and abuse/withdrawal handling are in place. Record the rollout cohort, limits and stop conditions. Use existing event/flag infrastructure rather than assume it needs rebuilding. | [Prepare observability, reporting and beta rollout](https://app.notion.com/p/42831f7bdb5681fb9176ff78c9f7f224), [Verify the phased MyDevStudio rollout and preserve visual parity](https://app.notion.com/p/42b31f7bdb568189952cc0338373f28d) | Not run |
| REL-16 | **Every customer-delivered template.** **Approved content and reuse.** Customer confirms factual claims and public permission. Published names, metrics and testimonials have a source; supplied private data is not automatically public. Exact reused code/design/media assets have applicable permission recorded. A visually referenced commercial template is not automatically licensed for redistribution. | [Add media approval, canonical URLs and redirects](https://app.notion.com/p/42831f7bdb56817db9d5f8ba47b1f267), [Document and verify the template pilot](https://app.notion.com/p/42831f7bdb568144a79dea20a18e7f62), [Validate the three reference pages and hand off to Site Creation](https://app.notion.com/p/43031f7bdb5681f4916adbbf4ecd501a) | Not run |

## Evidence record to copy for each execution

| Field                            | Record                                                       |
| -------------------------------- | ------------------------------------------------------------ |
| Check ID and release scope       | Pending                                                      |
| Environment and deployed commit  | Pending                                                      |
| Migrations/configuration         | Pending                                                      |
| Actors and approved test content | Pending                                                      |
| Steps and expected result        | Pending                                                      |
| Actual result                    | Pending                                                      |
| Evidence URL                     | Pending                                                      |
| Result                           | Not run / Pass / Fail / Blocked / Not applicable with reason |
| Executed by and date             | Unassigned; not executed                                     |
| Follow-up and existing task      | Pending                                                      |

## Release decision

- [ ] Exact deployed revision and capability scope recorded.
- [ ] All applicable checks have passing observed evidence.
- [ ] No unresolved critical cross-owner access, content exposure, saved-work loss or broken publication journey.
- [ ] Remaining defects have visible impact and a deliberate deferral.
- [ ] Support, write/publication pause and recovery instructions exercised.
- [ ] Customer-facing claims match the verified scope.

Pause rollout for unauthorized content exposure, silent saved-work loss or unreviewed publication. Preserve known-good releases while investigating. General lint/cosmetic checks do not become blanket deployment blockers; classify current browser failures and use the small functional release criterion.

PFG-016 → PFG-017 → PFG-023 dependencies remain intact. Record an earlier unpaid pilot's operational rehearsal as partial evidence without marking the full rollout/domain task Done. A public-only pilot never completes the per-page audience contract in PFG-033.

## Epic specifications

## MVP-E01 · Access, Studio and first draft

[Editable epic and task board](https://app.notion.com/p/43131f7bdb5681189601d53df8971ce7?pvs=204)

Plan: [MyDevStudio MVP Requirements and Completion Plan](https://app.notion.com/p/43031f7bdb56819b9421e7f4fde58579). Evidence: [MVP Release Acceptance and Evidence](https://app.notion.com/p/43031f7bdb56813aa0e4d7cffbe42e69).

## Outcome and release role

A new or returning owner reaches the correct site and creates exactly one editable private draft without choosing a public handle first.

**Release gate:** Public pilot.

**Product requirements:** MVP-R01, MVP-R02.

## Current evidence and remaining work

Title-only creation and Studio routes exist in current code. Older 4 December implementation notes are partly stale; observed sign-in return, error recovery and current screen evidence still need reconciliation.

Source baseline: [devhub-showcase 9f812fff](https://github.com/yusufyilmz/devhub-showcase/commit/9f812fff458e3c83326944ce87f57fe473a50705). Refresh current source before implementation. This epic is Planned; no new implementation or runtime verification is claimed.

## Existing tasks to reuse

[Make the MyDevStudio homepage a PageForge entry point](https://app.notion.com/p/42b31f7bdb5681fca60ce686bdb7de8e), [Add a Studio home and connect the site and portfolio editors](https://app.notion.com/p/42b31f7bdb568110adb6ecad4d458b72), [Create a draft page and open its editor](https://app.notion.com/p/42b31f7bdb5681619eb8c078a70b046f), [V12 · MyDevStudio home](https://app.notion.com/p/42c31f7bdb56811b8dc3d8bfa2e8b7a4), [V12 · Published examples](https://app.notion.com/p/42c31f7bdb5681deb1a5c12a93bd0378), [V12 · Sign in and resume](https://app.notion.com/p/42c31f7bdb5681299090e22e70c938a8), [V12 · Account Studio](https://app.notion.com/p/42c31f7bdb5681eda23ed7acd475a9a6), [V12 · Sites](https://app.notion.com/p/42c31f7bdb56819188cbd7df7b1e4a29), [V12 · Site Studio · Pages](https://app.notion.com/p/42c31f7bdb5681c0a304f68089eff17c), [V12 · Site settings](https://app.notion.com/p/42c31f7bdb5681659e27ea24efd65ab2), [V12 · Create page](https://app.notion.com/p/42c31f7bdb568138941df8b88ea6b688)

**Supporting work:** [Set routing, ownership and release boundaries](https://app.notion.com/p/42831f7bdb568134a15cf1b7af35486d), [Create owner-scoped JSONB tables and repositories](https://app.notion.com/p/42831f7bdb56815a9d90d14051ed31d0), [Capture the existing visual baseline and define shared navigation patterns](https://app.notion.com/p/42b31f7bdb5681a393d8fc3a96690768)

**Conditional or later work:** None.

## Acceptance criteria

- [ ] Guest starts creation, signs in and resumes the intended site/title without duplicate drafts.
- [ ] Existing owner reaches Sites, portfolio and CV from the shared Studio shell; unrelated account cannot open another owner draft.
- [ ] Title alone creates one draft with stable site/page IDs; retries and quota/validation errors preserve entered data.
- [ ] Empty, disabled-rollout and unavailable states give a valid next action.
- [ ] Customer-facing entry promises only enabled, verified capabilities.

## Dependencies and sequencing

Can begin now.

Do not require every app branch in the broad PFG-026/027 descriptions. Record which acceptance subset gates this release; original tickets stay open until their full criteria are satisfied. Preserve the approved seven-section/five-example homepage composition; test clearer copy within that structure rather than silently deleting or reprioritizing approved sections.

## Verification and Definition of Done

Use the main plan and release acceptance matrix. Record source presence, fixture checks, provider checks where applicable, the deployed revision and customer observation separately. The selected milestone requires passing applicable evidence and no critical ownership, saved-work or publication defect. Original broader tickets remain open until their full criteria and dependencies are met.

Status: Planned. Owner: unassigned. Dates: not estimated. Existing work may already be implemented; verification and specific fixes are the next step.

The linked task board below displays original task records. Updating a card updates the original record; there is no duplicate implementation backlog. Conditional work is linked above so it is not silently required by a smaller pilot.

[Open in Notion](https://app.notion.com/p/43131f7bdb5681f1951dc232848ce395)

## MVP-E02 · Site assembly, manual editing and selected starters

[Editable epic and task board](https://app.notion.com/p/43131f7bdb56812ab475ffc59c5b458c?pvs=204)

Plan: [MyDevStudio MVP Requirements and Completion Plan](https://app.notion.com/p/43031f7bdb56819b9421e7f4fde58579). Evidence: [MVP Release Acceptance and Evidence](https://app.notion.com/p/43031f7bdb56813aa0e4d7cffbe42e69).

## Outcome and release role

An owner builds a coherent small site from blank or a curated starter and makes useful edits that survive save and reload.

**Release gate:** Public pilot; advanced composition conditional.

**Product requirements:** MVP-R03, MVP-R04, MVP-R05, MVP-R06, MVP-R16.

## Current evidence and remaining work

Core document model, atomic operations, manual editor, starter application and shared rendering exist. Generic editor supports five kinds and four layouts; nested group composition is planned separately.

Source baseline: [devhub-showcase 9f812fff](https://github.com/yusufyilmz/devhub-showcase/commit/9f812fff458e3c83326944ce87f57fe473a50705). Refresh current source before implementation. This epic is Planned; no new implementation or runtime verification is claimed.

## Existing tasks to reuse

[Define versioned site, page and section JSON](https://app.notion.com/p/42831f7bdb56818594a6fad4d1050a44), [Save page and section edits atomically](https://app.notion.com/p/42831f7bdb5681b0a65dd29d88eeeff8), [Render registered sections with shared page composition](https://app.notion.com/p/42831f7bdb56817b9f57c3a24faf3029), [Build the blank Site Builder and page management](https://app.notion.com/p/42831f7bdb5681e1b78fde5a0e6ee89b), [Build the manual Page Builder and owner preview](https://app.notion.com/p/42831f7bdb568197a7c4fd1c56422b1f), [Apply versioned site, page and section templates](https://app.notion.com/p/42831f7bdb568116a151ddb00b2bc5e0), [Build the four pilot site starters](https://app.notion.com/p/42831f7bdb5681b8a091d90501065a65), [V12 · Services template · Studio Mellow](https://app.notion.com/p/42c31f7bdb5681b6a84de5cad2715e30), [V12 · Choose a template](https://app.notion.com/p/42c31f7bdb56812ea871d22a439e51a4), [V12 · Choose a custom layout](https://app.notion.com/p/42c31f7bdb56814ebf9ae63e2493d073), [V12 · Choose starting sections](https://app.notion.com/p/42c31f7bdb5681af94cde1bdee76debe), [V12 · Template library](https://app.notion.com/p/42c31f7bdb5681e5bbdef4a284ef0d8e), [V12 · PageForge editor](https://app.notion.com/p/42c31f7bdb5681b68efaf80f95df3657), [V12 · Private page preview](https://app.notion.com/p/42c31f7bdb56810cb1fdfcb4b879b17d)

**Supporting work:** [Audit and reconcile existing page builder work](https://app.notion.com/p/42831f7bdb568156be07e60d5d0b291e), [Verify the blank two-page build and publish journey](https://app.notion.com/p/42831f7bdb5681cbbfe3e2afd08f58ae), [Document and verify the template pilot](https://app.notion.com/p/42831f7bdb568144a79dea20a18e7f62)

**Conditional or later work:** [Prototype a page with a full-width hero, sticky profile and contact section](https://app.notion.com/p/43031f7bdb5681838063c04e7c39f811), [Define the versioned page model for groups, slots and placements](https://app.notion.com/p/43031f7bdb5681918c44e8d134e28871), [Preserve existing drafts and releases across the page-model upgrade](https://app.notion.com/p/43031f7bdb5681eea3d5d70da0b7b524), [Make group and slot edits atomic, retryable and undoable](https://app.notion.com/p/43031f7bdb5681cd9b56d4707997bd67), [Render full-width groups, readable content and inherited spacing](https://app.notion.com/p/43031f7bdb5681c78257e042de45ac7c), [Render a sticky column with responsive reading order](https://app.notion.com/p/43031f7bdb568185a3c8e2828d4860c2), [Edit layout groups and resize columns from the canvas or keyboard](https://app.notion.com/p/43031f7bdb5681ecbe01ee02b4033c7e), [Unify template and custom page creation in one draft editor](https://app.notion.com/p/43031f7bdb568197b763c28d3803f24a), [Insert selected sections from another template into a named slot](https://app.notion.com/p/43031f7bdb5681849c5cd5f77eabebe0), [Make device preview and canvas zoom independent of authored size](https://app.notion.com/p/43031f7bdb5681988f91d1b34c23f17b), [Verify the first editable page from creation through publication](https://app.notion.com/p/43031f7bdb5681308a85f58d442f9232), [Expose supported custom-section blocks in the generic page editor](https://app.notion.com/p/43031f7bdb5681de9167cdc0e36b90f2)

## Acceptance criteria

- [ ] A Home and About/service/case-study page can be created, renamed, ordered and set as home with stable IDs and valid slugs.
- [ ] Blank and selected-template paths open editable drafts; template preview consumes no capacity; apply is atomic and independently editable.
- [ ] Owner edits copy/media, adds/moves/duplicates/removes supported sections and changes supported variants/layouts; save/reload preserves content and intended selection.
- [ ] A competing revision does not silently overwrite content; failed operations do not partially modify a document.
- [ ] Site-level navigation/theme/header/footer ownership remains clear; navigation references survive page rename.
- [ ] Selected pilot compositions work at narrow and desktop widths with keyboard access and no sample-only transaction controls presented as live.

## Dependencies and sequencing

MVP-E01

PFG-007 already covers site management/navigation/homepage. PFG-011 already covers a site-template page subset and ID remapping: do not create duplicate baseline Site Creation tasks. Preserve PFG-107–124 as the existing advanced epic. PFG-117 is mandatory only when its new group-based composition ships; simple pilot can use existing supported layouts. Completing two selected starters does not complete PFG-013/014 full four-starter scope.

## Verification and Definition of Done

Use the main plan and release acceptance matrix. Record source presence, fixture checks, provider checks where applicable, the deployed revision and customer observation separately. The selected milestone requires passing applicable evidence and no critical ownership, saved-work or publication defect. Original broader tickets remain open until their full criteria and dependencies are met.

Status: Planned. Owner: unassigned. Dates: not estimated. Existing work may already be implemented; verification and specific fixes are the next step.

The linked task board below displays original task records. Updating a card updates the original record; there is no duplicate implementation backlog. Conditional work is linked above so it is not silently required by a smaller pilot.

[Open in Notion](https://app.notion.com/p/43131f7bdb568148b80dded368ca3cab)

## MVP-E03 · Publication, public addresses and privacy boundaries

[Editable epic and task board](https://app.notion.com/p/43131f7bdb5681aaa0e0c9141154867e?pvs=204)

Plan: [MyDevStudio MVP Requirements and Completion Plan](https://app.notion.com/p/43031f7bdb56819b9421e7f4fde58579). Evidence: [MVP Release Acceptance and Evidence](https://app.notion.com/p/43031f7bdb56813aa0e4d7cffbe42e69).

## Outcome and release role

The owner deliberately releases approved content at a stable public address, and visitors can access only the intended release.

**Release gate:** Public pilot; per-page audience before mixed privacy.

**Product requirements:** MVP-R07, MVP-R08, MVP-R11, MVP-R12.

## Current evidence and remaining work

Explicit immutable site releases, withdrawal/restore and owner boundaries exist. Latest publication includes every nonarchived site page; page-level audience contract is missing.

Source baseline: [devhub-showcase 9f812fff](https://github.com/yusufyilmz/devhub-showcase/commit/9f812fff458e3c83326944ce87f57fe473a50705). Refresh current source before implementation. This epic is Planned; no new implementation or runtime verification is claimed.

## Existing tasks to reuse

[Set routing, ownership and release boundaries](https://app.notion.com/p/42831f7bdb568134a15cf1b7af35486d), [Create owner-scoped JSONB tables and repositories](https://app.notion.com/p/42831f7bdb56815a9d90d14051ed31d0), [Publish and withdraw immutable site releases](https://app.notion.com/p/42831f7bdb5681119cf6d4a5e8f039f1), [Add media approval, canonical URLs and redirects](https://app.notion.com/p/42831f7bdb56817db9d5f8ba47b1f267), [Define and enforce the shared public handle namespace](https://app.notion.com/p/42b31f7bdb5681d5bad8fd1337db67e5), [Serve published PageForge sites at clean handle URLs](https://app.notion.com/p/42b31f7bdb56815cbff8eae0a10b16fb), [V12 · Private or unavailable page](https://app.notion.com/p/42c31f7bdb5681cfa5badf2ff4987106), [V12 · Choose a public handle](https://app.notion.com/p/42c31f7bdb568182b70dc7f5a68419fa), [V12 · Review and publish](https://app.notion.com/p/42c31f7bdb568171ae36c5b8a4aba069)

**Supporting work:** [Verify the blank two-page build and publish journey](https://app.notion.com/p/42831f7bdb5681cbbfe3e2afd08f58ae), [Prepare observability, reporting and beta rollout](https://app.notion.com/p/42831f7bdb5681fb9176ff78c9f7f224), [Verify the phased MyDevStudio rollout and preserve visual parity](https://app.notion.com/p/42b31f7bdb568189952cc0338373f28d)

**Conditional or later work:** [Add public and private visibility controls to each page](https://app.notion.com/p/42b31f7bdb568106982fd4ad85517644), [V12 · Page visibility](https://app.notion.com/p/42c31f7bdb5681e4a02ad542d7df4afd), [V12 · Private page sign-in gate](https://app.notion.com/p/42c31f7bdb568164a4eff67af02d4914)

## Acceptance criteria

- [ ] Owner reviews the exact site revision and included pages before publication; failure preserves the previous live release.
- [ ] For public-only pilot, every included nonarchived page contains approved public content and the site-wide release scope is explicit; mixed private pages are not promised.
- [ ] Unpublished changes are absent from anonymous routes, media, metadata and sitemap; signed-out and unrelated-owner checks are recorded.
- [ ] Handle claims, reserved names, rename/alias behavior and canonical public routes work without changing ID-based Studio links.
- [ ] Republish, withdrawal and restore produce the intended visitor result and preserve unrelated sites and legacy links.
- [ ] Before mixed privacy ships, PFG-033 denies withheld pages through direct URLs, aliases, translated routes, navigation, discovery and assets, including homepage replacement.

## Dependencies and sequencing

MVP-E01, MVP-E02

Do not describe the current gap as automatic draft leakage. A public-only pilot is a scoped release decision; it does not mark PFG-033 complete or weaken its existing criteria.

## Verification and Definition of Done

Use the main plan and release acceptance matrix. Record source presence, fixture checks, provider checks where applicable, the deployed revision and customer observation separately. The selected milestone requires passing applicable evidence and no critical ownership, saved-work or publication defect. Original broader tickets remain open until their full criteria and dependencies are met.

Status: Planned. Owner: unassigned. Dates: not estimated. Existing work may already be implemented; verification and specific fixes are the next step.

The linked task board below displays original task records. Updating a card updates the original record; there is no duplicate implementation backlog. Conditional work is linked above so it is not silently required by a smaller pilot.

[Open in Notion](https://app.notion.com/p/43131f7bdb56814fa56bf45cc4593c7c)

## MVP-E04 · Approved content, reusable assets and compatibility

[Editable epic and task board](https://app.notion.com/p/43131f7bdb5681f8bd11fd0e73bef39d?pvs=204)

Plan: [MyDevStudio MVP Requirements and Completion Plan](https://app.notion.com/p/43031f7bdb56819b9421e7f4fde58579). Evidence: [MVP Release Acceptance and Evidence](https://app.notion.com/p/43031f7bdb56813aa0e4d7cffbe42e69).

## Outcome and release role

Pilot sites use accurate, permissioned content and assets while current portfolio/CV behavior remains intact.

**Release gate:** Public pilot; import/export conditional on offer.

**Product requirements:** MVP-R09, MVP-R10, MVP-R13.

## Current evidence and remaining work

Owned media, portfolio/CV projections and reviewed import/export paths exist in some form. Exact external code/design asset permissions and customer-approved case-study content are not established by the research.

Source baseline: [devhub-showcase 9f812fff](https://github.com/yusufyilmz/devhub-showcase/commit/9f812fff458e3c83326944ce87f57fe473a50705). Refresh current source before implementation. This epic is Planned; no new implementation or runtime verification is claimed.

## Existing tasks to reuse

[Add media approval, canonical URLs and redirects](https://app.notion.com/p/42831f7bdb56817db9d5f8ba47b1f267), [V12 · Personal portfolio](https://app.notion.com/p/42c31f7bdb5681a18a23c5c59f2f74ca), [V12 · Public CV](https://app.notion.com/p/42c31f7bdb5681dd97a5f308306dfbed), [V12 · Portfolio editor](https://app.notion.com/p/42c31f7bdb5681619adcd6373500b680), [V12 · CV editor](https://app.notion.com/p/42c31f7bdb56818f9ef7e5ddcd734abd)

**Supporting work:** [Audit and reconcile existing page builder work](https://app.notion.com/p/42831f7bdb568156be07e60d5d0b291e), [Document and verify the template pilot](https://app.notion.com/p/42831f7bdb568144a79dea20a18e7f62), [Capture the existing visual baseline and define shared navigation patterns](https://app.notion.com/p/42b31f7bdb5681a393d8fc3a96690768), [Verify the phased MyDevStudio rollout and preserve visual parity](https://app.notion.com/p/42b31f7bdb568189952cc0338373f28d)

**Conditional or later work:** [Implement reviewed portfolio and PageForge import and export](https://app.notion.com/p/42831f7bdb568111b144c31e2ebd5333), [V12 · Import to PageForge](https://app.notion.com/p/42c31f7bdb5681d7a71fd1b29d57688c), [V12 · Visitor chat](https://app.notion.com/p/42c31f7bdb568135a526c360ddafa09f), [V12 · Personal homepage choice](https://app.notion.com/p/42c31f7bdb5681f29b57fba0097d2bc9)

## Acceptance criteria

- [ ] Each customer approves public project facts, client names, images and claims; missing evidence stays omitted or marked for owner input, never invented.
- [ ] Every reused third-party template/code/design asset has recorded source, version and suitable permission for the chosen commercial use.
- [ ] Published content uses approved media; missing/withdrawn assets have a stable fallback; foreign private assets are rejected.
- [ ] Existing portfolio, CV, edit and chat links retain their prior access behavior; this is compatibility verification, not a requirement to redesign every existing screen.
- [ ] If import/export is offered, the reviewed path makes scope clear, allocates fresh IDs and excludes unauthorized private fields; exported configuration is not sold as a fully integrated React project.

## Dependencies and sequencing

MVP-E02, MVP-E03

Start case-study intake as an assisted checklist; do not build a new evidence database/import pipeline before pilot need is demonstrated. PFG-012 already owns media approval; the genuinely new gap is third-party code/design redistribution permission.

## Verification and Definition of Done

Use the main plan and release acceptance matrix. Record source presence, fixture checks, provider checks where applicable, the deployed revision and customer observation separately. The selected milestone requires passing applicable evidence and no critical ownership, saved-work or publication defect. Original broader tickets remain open until their full criteria and dependencies are met.

Status: Planned. Owner: unassigned. Dates: not estimated. Existing work may already be implemented; verification and specific fixes are the next step.

The linked task board below displays original task records. Updating a card updates the original record; there is no duplicate implementation backlog. Conditional work is linked above so it is not silently required by a smaller pilot.

## Newly added gap work

[Verify commercial reuse rights for template code, designs and assets](https://app.notion.com/p/43131f7bdb568118a87ddf3560dd9d81)

[Open in Notion](https://app.notion.com/p/43131f7bdb568121b7b7e8176f97bc20)

## MVP-E05 · Reviewed AI assistance

[Editable epic and task board](https://app.notion.com/p/43131f7bdb5681e68ee2c6d8ea92e106?pvs=204)

Plan: [MyDevStudio MVP Requirements and Completion Plan](https://app.notion.com/p/43031f7bdb56819b9421e7f4fde58579). Evidence: [MVP Release Acceptance and Evidence](https://app.notion.com/p/43031f7bdb56813aa0e4d7cffbe42e69).

## Outcome and release role

An owner can obtain, review and apply a useful bounded AI proposal without losing facts, scope, ownership or revision safety.

**Release gate:** Required before AI is enabled or advertised; manual pilot can precede.

**Product requirements:** MVP-R14.

## Current evidence and remaining work

Real provider-backed constrained hero/text/CTA proposal code and deterministic checks exist; configured hosted provider evidence remains pending.

Source baseline: [devhub-showcase 9f812fff](https://github.com/yusufyilmz/devhub-showcase/commit/9f812fff458e3c83326944ce87f57fe473a50705). Refresh current source before implementation. This epic is Planned; no new implementation or runtime verification is claimed.

## Existing tasks to reuse

[Generate editable site and section proposals with PageForge AI](https://app.notion.com/p/42831f7bdb56815fb3b0e40f8f74cbcd), [Verify assistant preview, cost and failure behavior](https://app.notion.com/p/42831f7bdb5681a7b9e6fcec62baa939), [V12 · PageForge Assistant](https://app.notion.com/p/42c31f7bdb5681619b16f6f778ef0603)

**Supporting work:** [Define versioned site, page and section JSON](https://app.notion.com/p/42831f7bdb56818594a6fad4d1050a44), [Save page and section edits atomically](https://app.notion.com/p/42831f7bdb5681b0a65dd29d88eeeff8), [Enforce Free and Premium capacity on all write paths](https://app.notion.com/p/42831f7bdb5681408ebede6d5fd627fe), [Prepare observability, reporting and beta rollout](https://app.notion.com/p/42831f7bdb5681fb9176ff78c9f7f224)

**Conditional or later work:** [Generate typed page creation and page revision proposals with AI](https://app.notion.com/p/43031f7bdb56810498a1e0e891f3ddab), [Review, apply and undo an AI layout proposal in the editor](https://app.notion.com/p/43031f7bdb5681889617d8b066030c94)

## Acceptance criteria

- [ ] Offer explicitly matches supported generation kinds; unsupported page/app generation is not implied.
- [ ] About 20 diagnostic briefs cover sparse/complete content, missing facts, malformed/unsupported requests, stale revisions, failure and cancellation; results include corrections, latency and total cost.
- [ ] Preview shows affected scope and missing facts before an apply; dismissal/cancellation leaves content unchanged.
- [ ] Apply uses validated operations, one reviewed revision and idempotency; repeated acceptance does not duplicate content or charges.
- [ ] Logs omit prompts and credentials; failed usage reservations and retries recover predictably; manual edit and publish remain usable if AI is unavailable.
- [ ] AI-generated changes remain drafts until normal explicit publication.

## Dependencies and sequencing

MVP-E02, MVP-E03

Do not create a new generic AI evaluation ticket: PFG-022 already covers it. PFG-118/119 extends the newer page/group model and remains conditional on that model; it does not replace PFG-021/022.

## Verification and Definition of Done

Use the main plan and release acceptance matrix. Record source presence, fixture checks, provider checks where applicable, the deployed revision and customer observation separately. The selected milestone requires passing applicable evidence and no critical ownership, saved-work or publication defect. Original broader tickets remain open until their full criteria and dependencies are met.

Status: Planned. Owner: unassigned. Dates: not estimated. Existing work may already be implemented; verification and specific fixes are the next step.

The linked task board below displays original task records. Updating a card updates the original record; there is no duplicate implementation backlog. Conditional work is linked above so it is not silently required by a smaller pilot.

[Open in Notion](https://app.notion.com/p/43131f7bdb56817c8228c1f6581ead89)

## MVP-E06 · Release confidence, capacity and operations

[Editable epic and task board](https://app.notion.com/p/43131f7bdb568113a259c2a3e6e4feff?pvs=204)

Plan: [MyDevStudio MVP Requirements and Completion Plan](https://app.notion.com/p/43031f7bdb56819b9421e7f4fde58579). Evidence: [MVP Release Acceptance and Evidence](https://app.notion.com/p/43031f7bdb56813aa0e4d7cffbe42e69).

## Outcome and release role

A known deployed revision supports the selected customer journey with meaningful verification, bounded costs and an exercised recovery path.

**Release gate:** Public pilot.

**Product requirements:** MVP-R15.

## Current evidence and remaining work

Unit/build/quality checks pass at audited main; browser cases and Studio upload failed. Rollout flags/events and reporting exist; hosted checks and monitoring evidence are incomplete.

Source baseline: [devhub-showcase 9f812fff](https://github.com/yusufyilmz/devhub-showcase/commit/9f812fff458e3c83326944ce87f57fe473a50705). Refresh current source before implementation. This epic is Planned; no new implementation or runtime verification is claimed.

## Existing tasks to reuse

[Audit and reconcile existing page builder work](https://app.notion.com/p/42831f7bdb568156be07e60d5d0b291e), [Verify the blank two-page build and publish journey](https://app.notion.com/p/42831f7bdb5681cbbfe3e2afd08f58ae), [Document and verify the template pilot](https://app.notion.com/p/42831f7bdb568144a79dea20a18e7f62), [Enforce Free and Premium capacity on all write paths](https://app.notion.com/p/42831f7bdb5681408ebede6d5fd627fe), [Prepare observability, reporting and beta rollout](https://app.notion.com/p/42831f7bdb5681fb9176ff78c9f7f224), [Capture the existing visual baseline and define shared navigation patterns](https://app.notion.com/p/42b31f7bdb5681a393d8fc3a96690768), [Verify the phased MyDevStudio rollout and preserve visual parity](https://app.notion.com/p/42b31f7bdb568189952cc0338373f28d)

**Supporting work:** [Set routing, ownership and release boundaries](https://app.notion.com/p/42831f7bdb568134a15cf1b7af35486d), [Create owner-scoped JSONB tables and repositories](https://app.notion.com/p/42831f7bdb56815a9d90d14051ed31d0), [Save page and section edits atomically](https://app.notion.com/p/42831f7bdb5681b0a65dd29d88eeeff8), [Publish and withdraw immutable site releases](https://app.notion.com/p/42831f7bdb5681119cf6d4a5e8f039f1), [Add media approval, canonical URLs and redirects](https://app.notion.com/p/42831f7bdb56817db9d5f8ba47b1f267)

**Conditional or later work:** None.

## Acceptance criteria

- [ ] Confirm the actual deployed commit after resolving the upload-rate failure; do not infer Studio deployment from Storybook or a passing build.
- [ ] Classify failing browser cases into fixture/setup, obsolete expectation and actual defect; run a small critical owner/visitor journey covering create/save/publish/update/withdraw/restore.
- [ ] Record desktop, phone, keyboard, 200% zoom and shared-theme evidence for enabled surfaces; compare against current approved design once available.
- [ ] Verify quota/idempotency boundaries, including an independent-session last-slot race and content preservation after reduced entitlement.
- [ ] Use existing draft/publish/repeat-publish/quota/conversion events without raw authored content; measure cost/support and basic error/availability signals.
- [ ] Rehearse write pause, publish pause, rollback and recovery with known-good releases intact; provide a short support/runbook and incident owner only when assigned.

## Dependencies and sequencing

MVP-E01, MVP-E02, MVP-E03, MVP-E04

PFG-017 already covers funnel events, unit-cost criteria, report/withdraw controls and support runbook. Do not duplicate analytics or rollout work. PFG-036 contains wider app and language criteria: attach a release-specific evidence subset, keep future requirements open. Preserve code-quality-not-blocking-deployment preference; use critical functional release evidence, not every style check as a gate. Full PFG-017 depends on PFG-016. An earlier unpaid pilot can only record an explicitly partial operational evidence milestone; do not mark PFG-017 complete or remove its prerequisite. Preserve PFG-016 → full PFG-017 → PFG-023. Early pilot operations are partial PFG-017 evidence only. Environment verification can begin immediately; the complete journey proof follows the editor/publication work.

## Verification and Definition of Done

Use the main plan and release acceptance matrix. Record source presence, fixture checks, provider checks where applicable, the deployed revision and customer observation separately. The selected milestone requires passing applicable evidence and no critical ownership, saved-work or publication defect. Original broader tickets remain open until their full criteria and dependencies are met.

Status: Planned. Owner: unassigned. Dates: not estimated. Existing work may already be implemented; verification and specific fixes are the next step.

The linked task board below displays original task records. Updating a card updates the original record; there is no duplicate implementation backlog. Conditional work is linked above so it is not silently required by a smaller pilot.

[Open in Notion](https://app.notion.com/p/43131f7bdb5681739c84deb169539b81)

## MVP-E07 · Paid product and custom-domain readiness

[Editable epic and task board](https://app.notion.com/p/43131f7bdb56819e8a0fe7577c6cc878?pvs=204)

Plan: [MyDevStudio MVP Requirements and Completion Plan](https://app.notion.com/p/43031f7bdb56819b9421e7f4fde58579). Evidence: [MVP Release Acceptance and Evidence](https://app.notion.com/p/43031f7bdb56813aa0e4d7cffbe42e69).

## Outcome and release role

The customer can purchase the actual promised service, understand limits and maintain access to existing content through billing/domain changes.

**Release gate:** Paid self-service; domain checks before domains are sold.

**Product requirements:** MVP-R15, MVP-R16.

## Current evidence and remaining work

Billing intentionally accepts only test mode; PFG-016 requires sandbox provider proof. Domain services exist but real DNS/TLS lifecycle is unverified. Permanent pricing is unvalidated.

Source baseline: [devhub-showcase 9f812fff](https://github.com/yusufyilmz/devhub-showcase/commit/9f812fff458e3c83326944ce87f57fe473a50705). Refresh current source before implementation. This epic is Planned; no new implementation or runtime verification is claimed.

## Existing tasks to reuse

[Enforce Free and Premium capacity on all write paths](https://app.notion.com/p/42831f7bdb5681408ebede6d5fd627fe), [Verify Stripe upgrades and downgrade behavior](https://app.notion.com/p/42831f7bdb5681e3b6f4d129e5c09484), [Verify custom domain ownership and hosted fallback](https://app.notion.com/p/42831f7bdb5681f2a3a2e1d5900394f2), [V12 · Pricing](https://app.notion.com/p/42c31f7bdb568141b65ae6d1f7c81107), [V12 · Domains and aliases](https://app.notion.com/p/42c31f7bdb56812db481c81956526355), [V12 · Billing](https://app.notion.com/p/42c31f7bdb568155b761c2d98fe39ac2)

**Supporting work:** [Add media approval, canonical URLs and redirects](https://app.notion.com/p/42831f7bdb56817db9d5f8ba47b1f267), [Prepare observability, reporting and beta rollout](https://app.notion.com/p/42831f7bdb5681fb9176ff78c9f7f224), [Define and enforce the shared public handle namespace](https://app.notion.com/p/42b31f7bdb5681d5bad8fd1337db67e5), [Serve published PageForge sites at clean handle URLs](https://app.notion.com/p/42b31f7bdb56815cbff8eae0a10b16fb)

**Conditional or later work:** None.

## Acceptance criteria

- [ ] PFG-016 records real sandbox checkout, webhook delivery/replay, entitlement UI update, failure, cancellation and downgrade with drafts/live links preserved.
- [ ] A separate explicit live-mode activation task follows successful sandbox evidence; credentials/environments are isolated and test defaults remain safe.
- [ ] Price, renewal/cancellation, support scope, quotas and provider limits match implementation; prices are validated offer decisions, not inherited assistant suggestions.
- [ ] If domains are sold, ownership, duplicate claims, DNS/TLS, canonical URLs, detachment/downgrade and hosted fallback are verified.
- [ ] Paid service economics count setup/revisions/customer chasing separately from recurring hosting, model usage and support.

## Dependencies and sequencing

MVP-E03, MVP-E06

A founder-assisted pilot can be separately scoped and paid through an appropriate existing business workflow. It does not prove automated SaaS checkout or self-service demand. Do not enable live charges during planning. Preserve the existing PFG-017 -> PFG-016 and PFG-023 -> PFG-017 chains. Sandbox billing can run before full rollout, while live activation follows release evidence; document milestone-level sequencing rather than introducing a whole-epic cycle. Sandbox verification can start before this whole epic is ready; full rollout/domain dependencies remain PFG-016 → PFG-017 → PFG-023. Live activation requires the known-good core release and the validated offer.

## Verification and Definition of Done

Use the main plan and release acceptance matrix. Record source presence, fixture checks, provider checks where applicable, the deployed revision and customer observation separately. The selected milestone requires passing applicable evidence and no critical ownership, saved-work or publication defect. Original broader tickets remain open until their full criteria and dependencies are met.

Status: Planned. Owner: unassigned. Dates: not estimated. Existing work may already be implemented; verification and specific fixes are the next step.

The linked task board below displays original task records. Updating a card updates the original record; there is no duplicate implementation backlog. Conditional work is linked above so it is not silently required by a smaller pilot.

## Newly added gap work

[Prepare explicit live billing activation after sandbox verification](https://app.notion.com/p/43131f7bdb56812fa7b5cc36c445cf6d)

[Open in Notion](https://app.notion.com/p/43131f7bdb5681ef8a07dcefe89c5190)

## MVP-E08 · External pilot and next-product decision

[Editable epic and task board](https://app.notion.com/p/43131f7bdb5681e9a693dd77e64d4183?pvs=204)

Plan: [MyDevStudio MVP Requirements and Completion Plan](https://app.notion.com/p/43031f7bdb56819b9421e7f4fde58579). Evidence: [MVP Release Acceptance and Evidence](https://app.notion.com/p/43031f7bdb56813aa0e4d7cffbe42e69).

## Outcome and release role

Learn which reachable cohort values the result, how independently they can use it, and which subsequent work is justified.

**Release gate:** Business validation; distinct from technical completion.

**Product requirements:** Commercial evidence and next-release decision.

## Current evidence and remaining work

User confirmed no launch, external users, customer sites or payments. No actual cohort, pricing or capacity commitment is established.

Source baseline: [devhub-showcase 9f812fff](https://github.com/yusufyilmz/devhub-showcase/commit/9f812fff458e3c83326944ce87f57fe473a50705). Refresh current source before implementation. This epic is Planned; no new implementation or runtime verification is claimed.

## Existing tasks to reuse

[Prioritize platform integrations from measured usage](https://app.notion.com/p/42831f7bdb5681e7a535cfa33b469565)

**Supporting work:** [Document and verify the template pilot](https://app.notion.com/p/42831f7bdb568144a79dea20a18e7f62), [Prepare observability, reporting and beta rollout](https://app.notion.com/p/42831f7bdb5681fb9176ff78c9f7f224), [Verify assistant preview, cost and failure behavior](https://app.notion.com/p/42831f7bdb5681a7b9e6fcec62baa939)

**Conditional or later work:** None.

## Acceptance criteria

- [ ] Research approximately ten qualified prospects in one cohort using current need, past workflow and real material; agency and consultant results remain separate.
- [ ] Test a clearly scoped offer and record commitments/objections; three paid commitments is a proposed decision rule, not a market conversion benchmark.
- [ ] Deliver about five real approved sites and record customer active time, founder labor, revisions, support and successful visitor actions.
- [ ] Observe a real necessary edit without coaching; four of five within ten minutes is a proposed usability target, not organic retention.
- [ ] Follow continued use, voluntary payment, relevant sharing/inquiries and agency repeat delivery on a suitable timescale; do not use daily editing as a universal success requirement.
- [ ] Use PFG-024 to decide the next integration/expansion from measured value/cost, or choose service delivery, a different segment or personal utility.

## Dependencies and sequencing

MVP-E01, MVP-E02, MVP-E03, MVP-E04, MVP-E06

MVP technical acceptance and business validation are separate states. A feature can be complete before demand is validated; a paid assisted service does not establish self-service product-market fit. Recruitment/outreach requires explicit execution authorization later; this task creates plans only. Discovery and offer design start immediately. Listed epic dependencies apply to delivery/publication, not to beginning conversations. A negative discovery result is recorded honestly and may justify deferring delivery.

## Verification and Definition of Done

Use the main plan and release acceptance matrix. Record source presence, fixture checks, provider checks where applicable, the deployed revision and customer observation separately. The selected milestone requires passing applicable evidence and no critical ownership, saved-work or publication defect. Original broader tickets remain open until their full criteria and dependencies are met.

Status: Planned. Owner: unassigned. Dates: not estimated. Existing work may already be implemented; verification and specific fixes are the next step.

The linked task board below displays original task records. Updating a card updates the original record; there is no duplicate implementation backlog. Conditional work is linked above so it is not silently required by a smaller pilot.

## Newly added gap work

[Recruit the first pilot cohort and test a scoped offer](https://app.notion.com/p/43131f7bdb568184875cf1959c5cbab1)

[Deliver and observe the first customer pilot sites](https://app.notion.com/p/43131f7bdb56812daae9d0e3eeb76173)

[Open in Notion](https://app.notion.com/p/43131f7bdb5681febe4de1644d3b8380)

## New gap task specifications

## PFG-125 · Recruit the first pilot cohort and test a scoped offer

[Original task record](https://app.notion.com/p/43131f7bdb568184875cf1959c5cbab1?pvs=204)

## Objective

Recruit the first pilot cohort and test a scoped offer.

## Why this is new work

Existing PFG-014 verifies technical starter journeys and PFG-017 instruments/rehearses rollout. Neither executes external customer discovery and offer testing.

## Requirements and scope

Launch plan: [MyDevStudio MVP Requirements and Completion Plan](https://app.notion.com/p/43031f7bdb56819b9421e7f4fde58579). Coordination epic: [External pilot and next-product decision](https://app.notion.com/p/43131f7bdb5681e9a693dd77e64d4183).

This task adds the missing deliverable to the existing backlog. Existing technical acceptance, implementation and verification tasks retain their ownership. Current result: Not started; no execution evidence is claimed.

## Acceptance criteria

- [ ] Record one cohort and qualification criteria, approximately ten real conversations and current alternatives/material.
- [ ] Record willingness to commit to a concrete delivery, price, timing and scope, with reasons for rejection.
- [ ] Keep consultant and agency evidence separate; treat three commitments as a proposed learning threshold.
- [ ] No invented customer claims; no messages sent without explicit outreach authorization.

## Dependencies

- Launch PRD cohort hypothesis and selected public-only scope

## How to verify

Review the cohort log, real conversation notes, existing alternatives, exact offer and commitment/refusal evidence. A negative result can complete the experiment with a recorded decision; three commitments is a learning target, not a condition for fabricating success.

## Evidence and completion

- Source/configuration or customer-evidence links: pending.
- Executed checks and actual outcomes: not run.
- Remaining limitations and decision: pending.
- Owner and dates: unassigned; no deadline invented.

Planning does not send outreach, change repository code, deploy, publish customer data or enable live charges. Preserve the existing authorization rules when execution begins.

## PFG-126 · Deliver and observe the first customer pilot sites

[Original task record](https://app.notion.com/p/43131f7bdb56812daae9d0e3eeb76173?pvs=204)

## Objective

Deliver and observe the first customer pilot sites.

## Why this is new work

Existing PFG-010/014 prove fixture/manual technical flows. This task measures real customer usefulness, independent editing and delivery effort.

## Requirements and scope

Launch plan: [MyDevStudio MVP Requirements and Completion Plan](https://app.notion.com/p/43031f7bdb56819b9421e7f4fde58579). Coordination epic: [External pilot and next-product decision](https://app.notion.com/p/43131f7bdb5681e9a693dd77e64d4183).

This task adds the missing deliverable to the existing backlog. Existing technical acceptance, implementation and verification tasks retain their ownership. Current result: Not started; no execution evidence is claimed.

## Acceptance criteria

- [ ] Around five customer sites use approved public facts and assets, with each intended visitor action checked.
- [ ] Record founder hours, customer active time, revisions and support separately.
- [ ] Observe a necessary update without coaching; report prompt-driven usability separately from organic repeat use.
- [ ] Record voluntary continuation, sharing, payment and follow-on work without claiming assisted purchases prove self-service demand.

- Before publication, record source/permission for names, claims, metrics, client work and media. Missing facts remain omitted or require owner input. Start intake as an assisted checklist; do not build a new import/provenance platform without observed need.

## Dependencies

- PFG-125
- MVP-E06 public pilot technical gate

## How to verify

Review each approved public site and its intended action, owner approval record, timing/support log and independent-edit observation. Distinguish prompted usability from natural continued use and assisted payment from SaaS demand. Feed the evidence into PFG-024.

## Evidence and completion

- Source/configuration or customer-evidence links: pending.
- Executed checks and actual outcomes: not run.
- Remaining limitations and decision: pending.
- Owner and dates: unassigned; no deadline invented.

Planning does not send outreach, change repository code, deploy, publish customer data or enable live charges. Preserve the existing authorization rules when execution begins.

## Linked prerequisites

[Recruit the first pilot cohort and test a scoped offer](https://app.notion.com/p/43131f7bdb568184875cf1959c5cbab1); [Release confidence, capacity and operations](https://app.notion.com/p/43131f7bdb568113a259c2a3e6e4feff).

## PFG-127 · Verify commercial reuse rights for template code, designs and assets

[Original task record](https://app.notion.com/p/43131f7bdb568118a87ddf3560dd9d81?pvs=204)

## Objective

Verify commercial reuse rights for template code, designs and assets.

## Why this is new work

PFG-012 covers ownership/publication of uploaded media; it does not establish rights to redistribute third-party code/design systems or templates in a commercial builder.

## Requirements and scope

Launch plan: [MyDevStudio MVP Requirements and Completion Plan](https://app.notion.com/p/43031f7bdb56819b9421e7f4fde58579). Coordination epic: [Approved content, reusable assets and compatibility](https://app.notion.com/p/43131f7bdb5681f8bd11fd0e73bef39d).

This task adds the missing deliverable to the existing backlog. Existing technical acceptance, implementation and verification tasks retain their ownership. Current result: Not started; no execution evidence is claimed.

## Acceptance criteria

- [ ] For every affected reused asset record source URL, exact version, license and intended redistribution/use.
- [ ] Distinguish MIT Core/Starter, Magic Portfolio CC BY-NC and separate Pro terms; do not assume one license applies to all products.
- [ ] Resolve incompatible/uncertain use with permission, replacement or independent implementation before affected commercial distribution.
- [ ] Keep evidence attached; no blanket claim that all Once UI or project assets are restricted.

## Dependencies

- Exact candidate asset inventory from PFG-001/PFG-124

## How to verify

Review every asset selected for the actual launch against its current source/version/license and intended use. Each row has evidence and a disposition: compatible, permission obtained, replaced, or excluded. Unresolved restrictions block only the affected asset. No legal assurance is inferred from visual similarity.

## Evidence and completion

- Source/configuration or customer-evidence links: pending.
- Executed checks and actual outcomes: not run.
- Remaining limitations and decision: pending.
- Owner and dates: unassigned; no deadline invented.

Planning does not send outreach, change repository code, deploy, publish customer data or enable live charges. Preserve the existing authorization rules when execution begins.

## Sources to verify for affected assets

[Once UI official license agreement](https://once-ui.com/license-agreement) and [Magic Portfolio product license information](https://once-ui.com/products/magic-portfolio). Capture the exact current license/version for the assets actually chosen; these links do not establish permission for every planned use.

## PFG-128 · Prepare explicit live billing activation after sandbox verification

[Original task record](https://app.notion.com/p/43131f7bdb56812fa7b5cc36c445cf6d?pvs=204)

## Objective

Prepare explicit live billing activation after sandbox verification.

## Why this is new work

PFG-016 explicitly verifies test-mode billing; current implementation rejects live credentials/prices/subscriptions. A live commercial mode is a separate implementation and launch contract.

## Requirements and scope

Launch plan: [MyDevStudio MVP Requirements and Completion Plan](https://app.notion.com/p/43031f7bdb56819b9421e7f4fde58579). Coordination epic: [Paid product and custom-domain readiness](https://app.notion.com/p/43131f7bdb56819e8a0fe7577c6cc878).

This task adds the missing deliverable to the existing backlog. Existing technical acceptance, implementation and verification tasks retain their ownership. Current result: Not started; no execution evidence is claimed.

## Acceptance criteria

- [ ] Design and implement explicit environment/mode separation with safe test defaults, allowed live product/price mapping and correct webhook secret isolation.
- [ ] Customer-visible recurring price, limits, cancellation and support/data-handling commitments match the actual offer.
- [ ] Document controlled activation, verification, rollback and handling of existing customers without destructive entitlement changes.
- [ ] Activation and any real charge remain separate explicitly authorized operations; planning does not switch live billing on.

## Dependencies

- PFG-016 full sandbox evidence
- PFG-015 capacity evidence
- MVP-E06 known deployed release
- Validated offer/price decision

## How to verify

First attach PFG-016 sandbox lifecycle and PFG-015 entitlement evidence. Review test/live separation, allowed production price mapping, webhook isolation, public terms, activation and rollback instructions. Do not mark live transactions verified from mocks or configuration review; any real activation/charge follows explicit execution authorization.

## Evidence and completion

- Source/configuration or customer-evidence links: pending.
- Executed checks and actual outcomes: not run.
- Remaining limitations and decision: pending.
- Owner and dates: unassigned; no deadline invented.

Planning does not send outreach, change repository code, deploy, publish customer data or enable live charges. Preserve the existing authorization rules when execution begins.

## Linked prerequisites and source

[Verify Stripe upgrades and downgrade behavior](https://app.notion.com/p/42831f7bdb5681e3b6f4d129e5c09484); [Enforce Free and Premium capacity on all write paths](https://app.notion.com/p/42831f7bdb5681408ebede6d5fd627fe); [Release confidence, capacity and operations](https://app.notion.com/p/43131f7bdb568113a259c2a3e6e4feff); [Recruit the first pilot cohort and test a scoped offer](https://app.notion.com/p/43131f7bdb568184875cf1959c5cbab1).

[Current test-only billing schema](https://github.com/yusufyilmz/devhub-showcase/blob/9f812fff458e3c83326944ce87f57fe473a50705/packages/billing/src/schemas/stripe.ts).

## Planning verification

Read back all 15 created pages, verified all eight epic relations and dependencies, checked the exact task sets in all eight filtered task boards, and confirmed the launch view contains 54 existing tasks plus four new tasks. The original 124 task names, statuses, priorities, Epic labels and implementation-order fields are unchanged. All eight new epics are Planned; all four new tasks are Not started.

The 16 release acceptance cases are planning requirements and remain Not run for the next candidate release. No repository implementation, build/test execution, provider activation, customer outreach or deployment was performed during this planning task.
