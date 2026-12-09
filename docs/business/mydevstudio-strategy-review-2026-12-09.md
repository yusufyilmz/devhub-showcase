# MyDevStudio and PageForge: prelaunch strategy and product review

**Research date:** 9 December 2026, Europe/Madrid  
**Decision context:** Yusuf confirmed that the product has not launched and has no external users, customer sites or paying customers. No specific weekly capacity, monthly budget or revenue target was supplied.  
**Scope:** Read-only research. No repository implementation, commit, push, deployment, Notion edit, Figma edit or customer outreach was performed.

## 1. Recommendation

**Continue the project by testing a smaller commercial offer with the existing product. Do not make completion of the whole platform the condition for meeting the first customer.**

The active repository already contains a substantial PageForge implementation. The specifications also contain a detailed creation, editing and publishing journey. This is not a project that needs another broad architecture proposal before it can learn anything useful.

The largest uncertainties are now:

1. Which reachable customer has an immediate reason to use and pay for the result?
2. Can that customer complete a useful publication journey reliably?
3. Does the product improve their actual workflow enough to justify switching from an existing builder, a template, an agency or doing nothing?
4. Can the result be delivered and supported economically?

My first hypothesis is an assisted professional site for an independent technical consultant or specialist freelancer with a current client-facing need. The initial result would be approved case studies, clear services and a working inquiry action. An agency delivery pilot is a competing hypothesis and may be better if there is access to an agency with a real upcoming project. The current portfolio/CV assets make the professional segment convenient to serve; they do not prove demand.

The offer to test is approximately: **“Turn work you have already done into a credible professional site, then update it without rebuilding it.”** This is proposed positioning, not a proven competitive advantage or an approved brand change.

Keep MyDevStudio as the product umbrella and PageForge as its editing engine unless customer evidence suggests otherwise. Preserve the wider vision, but delay Calendar, Tasks, Fitness, Boards, Jobs and other independent app products as commercial launch requirements. The PRD already phases optional apps; the recommendation is to put customer evidence between those phases.

The most useful first milestone is a small group of external people who publish real, approved content, understand how to update it and make a concrete payment decision. A large template count, a complete Figma inventory or a clean unit-test run cannot substitute for that evidence.

## 2. What was reviewed and what remains unverified

| Source | Actual coverage | Important limit |
| --- | --- | --- |
| Linked Notion project | All 124 accessible task pages, 14 thematic design documents, Design Gallery, PRD, engineering handoff and task template: 142 page texts | This covers the accessible project graph discovered from the supplied database, not every private or unlinked page in the workspace |
| Active repository | Complete filename inventory; targeted source, architecture, migrations, tests, documentation and CI inspection at a pinned commit | Not every source file was read |
| Historical repository | Complete filename inventory and targeted review of earlier editor, AI, export, auth and server-fetch code | Historical design/reference evidence, not a second verified production product |
| Repository file accounting | 239 files retrieved: 37 fully inspected, 7 substantively inspected, 13 inspected through targeted matches, 182 retrieved only | Downloaded files are not counted as fully read |
| Prior discussions | Relevant retrieved excerpts and summaries, including recent creation, reuse, Figma and migration decisions | Complete raw conversation history was not available; previous assistant assertions were not treated as verified current facts |
| Figma | Top-level inventory of 68 pages, including separators, archived work and recovery pages | A subsequent targeted request hit the Professional Full-seat MCP limit; detailed frames and screenshots were not inspected |
| V12 prototype | Current ZIP downloaded and HTML catalogue and selected creator/save/publish/AI source inspected | Sample data and simulated operations; rendering failed because browser binaries were unavailable; older archived ZIP/PDF and image attachments were not read |
| External market | Official product documentation, current pricing and a purposive sample of user discussions | Vendor capability descriptions were not benchmarked hands-on; forum comments are anecdotal, not representative market statistics |

One stale Gallery reference was inaccessible. The working Gallery and its current linked documents were read. The supplied GitHub name devhubshowcase returned 404; the accessible active repository is [yusufyilmz/devhub-showcase](https://github.com/yusufyilmz/devhub-showcase).

The active source snapshot is [9f812fff458e3c83326944ce87f57fe473a50705](https://github.com/yusufyilmz/devhub-showcase/commit/9f812fff458e3c83326944ce87f57fe473a50705), merged on 8 December 2026. Historical pageforge-ai main is [82ee192f7b9125bf42b899fb3e356c2be4983eb2](https://github.com/yusufyilmz/pageforge-ai/commit/82ee192f7b9125bf42b899fb3e356c2be4983eb2), dated 7 June 2025.

No local build or test suite was run in this review. Existing remote CI results were inspected. No hosted database policies, real OAuth flow, live AI generation, Stripe checkout, custom-domain lifecycle, production accessibility audit or deployed visual quality were verified. These boundaries matter when interpreting the findings below.

## 3. What the project already has

### A useful architectural foundation

The active repository has versioned site/page/section documents, validated manual edit operations, revision handling, private drafts, owner-scoped persistence, explicit immutable releases, withdrawal and restore. There are also templates, owned-media paths, collections, import/export paths, domain handling, language mappings and rollout events. These are assets to finish and verify, not features to propose again as if absent.

Source evidence: [document schema](https://github.com/yusufyilmz/devhub-showcase/blob/9f812fff458e3c83326944ce87f57fe473a50705/packages/types/src/page/pageforge/schema.ts), [manual edit operations](https://github.com/yusufyilmz/devhub-showcase/blob/9f812fff458e3c83326944ce87f57fe473a50705/packages/lib/src/services/pageforge/page-edits.ts), [release repository](https://github.com/yusufyilmz/devhub-showcase/blob/9f812fff458e3c83326944ce87f57fe473a50705/packages/lib/src/repositories/pageforge/releases.ts), [rollout events and controls](https://github.com/yusufyilmz/devhub-showcase/blob/9f812fff458e3c83326944ce87f57fe473a50705/supabase/migrations/20261203090300_pageforge_rollout.sql).

The title-only private draft creation path exists in current code. Some older Notion reviews describe a placeholder that the inspected commit has since replaced. Source and current evidence must take precedence over those older implementation notes. [Current creation form](https://github.com/yusufyilmz/devhub-showcase/blob/9f812fff458e3c83326944ce87f57fe473a50705/apps/my-dev-studio/views/pageforge/create-page-form.tsx).

### Three different capability inventories

| Surface | Verified source-level scope | Consequence |
| --- | --- | --- |
| Portfolio/shared catalogue | Documentation describes 48 authorable types; another inventory describes 42 converted families plus native types | Useful reuse base, but not a promise that every generic editor surface supports every type |
| Generic PageForge documents | Five section kinds: hero, text, CTA, list and gallery; lists have eight variants; four layouts: flow, split-scroll, cover and gallery | Sufficient for purposeful simple sites, narrower than the total Figma/library inventory |
| Current generic AI proposal | Hero/text/CTA proposals, strict schema, missing-fact reporting, reviewed application and revision checks | Do not advertise arbitrary full-site, app or all-component generation as currently proven |

The generic system/light/dark setting also differs from the named portfolio palettes. Product claims should describe the specific surface being sold. [Schema](https://github.com/yusufyilmz/devhub-showcase/blob/9f812fff458e3c83326944ce87f57fe473a50705/packages/types/src/page/pageforge/schema.ts), [AI proposal service](https://github.com/yusufyilmz/devhub-showcase/blob/9f812fff458e3c83326944ce87f57fe473a50705/packages/assistant/src/studio/pageforge-proposal.ts).

### The planning problem is evidence and priority

The 124 tasks currently comprise 107 Not started, 11 In review, 5 In progress and 1 Blocked. That is not a completion percentage. All 64 V12 screen tasks still await screen review, while underlying functionality may already exist. The handoff explicitly allows linking and verifying existing implementation.

PFG-107–124 is a substantive newer plan: groups/slots/placements, reader-first migrations, atomic group edits, width and sticky composition, keyboard-capable canvas editing, template mixing, preview geometry, bounded AI proposals, media/motion and reference-page verification. Do not replace it with a competing architecture plan. Separate foundational work needed by the first real site from advanced options whose value is still hypothetical.

Use the [PRD](https://app.notion.com/p/42b31f7bdb5681bfa0afc50523907a8a) and [engineering handoff](https://app.notion.com/p/42c31f7bdb56814a8bf5c33f12a9e35d) as the current contracts, alongside approved newer tickets and actual source.

## 4. The launch gaps that matter most

### Browser behavior and deployment need trustworthy evidence

At the exact inspected active commit, the [remote CI run](https://github.com/yusufyilmz/devhub-showcase/actions/runs/48152909245) records:

| Check | Observed result |
| --- | --- |
| Unit tests | Passed; 15 successful Turbo tasks |
| Code quality, architecture/circular checks and dependency audit | Passed |
| Production monorepo build, Storybook build, Verify job | Passed |
| Browser shard 1 | 52 failed, 48 passed |
| Browser shard 2 | 52 failed, 47 passed, 1 skipped |
| Visual screenshots | 2 failed, 6 passed |
| Studio deployment | Failed during upload after the build passed |

The 104 browser failures include desktop/mobile cases and are not 104 demonstrated production defects. Logs include HTML where JSON was expected, missing locators and theme expectations. These require classification into fixture/setup errors, stale tests and actual regressions.

The [deployment job](https://github.com/yusufyilmz/devhub-showcase/actions/runs/48152909245/job/147807962649) failed with Vercel upload-rate error api-upload-free after more than 5,000 requests. A passed build or separate successful Storybook deployment does not establish that the current Studio commit is live.

Repair the critical user journey and verify the deployed revision. Preserve the existing preference that general code-quality checks should not block deployment. A small release criterion for ownership, saving, publication and visitor access is more useful than turning every cosmetic check into a blocking gate.

### Per-page audience is an actual missing contract

The latest publication SQL copies every nonarchived site page into the release. It filters hidden section placements, but the schema and release logic do not implement a page-level audience field. This is a gap against PFG-033 and the PRD's mixed public/private model. [Publish implementation](https://github.com/yusufyilmz/devhub-showcase/blob/9f812fff458e3c83326944ce87f57fe473a50705/supabase/migrations/20261205100000_pageforge_list_gallery_sections.sql).

This is **not evidence of an automatic draft leak**: drafts remain separate until explicit site publication. A deliberately public-only pilot can be evaluated sooner if all included pages contain approved public material and release review clearly explains the site-wide scope. Do not promise private pages within a public site, individual page withdrawal or private app pages until those rules and every public projection are verified.

### Billing and external providers are not commercially proven

The billing implementation intentionally requires test credentials and rejects live prices/subscriptions. That is a deliberate guard, not an accidental configuration typo. Existing sandbox lifecycle, replay, cancellation, failure and downgrade behavior needs verification, followed by an explicit live-mode launch design before selling automated subscriptions. [Stripe schema](https://github.com/yusufyilmz/devhub-showcase/blob/9f812fff458e3c83326944ce87f57fe473a50705/packages/billing/src/schemas/stripe.ts), [billing guide](https://github.com/yusufyilmz/devhub-showcase/blob/9f812fff458e3c83326944ce87f57fe473a50705/docs/dev-studio/stripe-billing.md).

The AI provider path is real but constrained; no configured hosted generation was tested. Domain service code is present; DNS ownership, TLS and fallback behavior were not exercised. Sell only the capabilities actually verified for the pilot. An assisted service can be evaluated separately from an automated SaaS checkout, with a clear, legitimate payment arrangement and delivery scope.

The installed-site app route remains a Coming soon placeholder. Existing standalone Calendar/Jobs or other tools do not establish that generic installed app pages are ready. [App route](https://github.com/yusufyilmz/devhub-showcase/blob/9f812fff458e3c83326944ce87f57fe473a50705/apps/my-dev-studio/app/studio/sites/%5BsiteId%5D/apps/page.tsx).

## 5. What competitors have already built

### Competitive map

| Category | Examples and verified capabilities | What this means for MyDevStudio |
| --- | --- | --- |
| Component-based AI site creation and delivery | Relume combines component assembly, hosting/publishing and exports; its newer custom-component/export work includes React projects | The closest overlap deserves a direct workflow comparison before claiming uniqueness |
| Mature visual builders with AI | Wix Harmony combines prompting and drag/drop; Framer AI creates editable pages/sections; Webflow has an AI site builder; Squarespace combines Blueprint AI and Fluid Engine | AI plus manual editing is an established expectation |
| General AI software builders | Lovable offers a broad app-building product with credit-based plans; other researched alternatives include Bolt, v0 and Replit | A narrowly constrained site editor should compete on the selected job and reliability, not on building arbitrary apps |
| Embeddable editor infrastructure | Puck provides an MIT React editor using existing components; its AI product can operate with that component model. Builder supports AI generation using registered custom components | React, reusable components and structured AI output are useful engineering choices, not a standalone moat |
| Affordable simple sites | Carrd Pro Standard is advertised at $19/year; Framer Basic at $10/month with yearly billing | Generic small-site subscriptions face inexpensive alternatives |
| Professional identity and portfolios | Kickresume converts resumes to sites; PortfolioOS advertises resume/LinkedIn/GitHub import and visitor AI; Gitfolio derives portfolio/CV material from code; Contra combines portfolios with freelancer workflows | Resume import, a portfolio chatbot and GitHub content are already occupied feature areas |
| Portability-oriented builders | Webstudio advertises static and dynamic exports and design-token support | Portability can strengthen trust, but should not be claimed as unique |

Primary sources: [Relume](https://www.relume.ai/), [Wix Harmony](https://www.wix.com/harmony), [Framer AI](https://www.framer.com/ai/), [Webflow AI documentation](https://help.webflow.com/hc/en-us/articles/38840145286035-Build-a-site-with-Webflow-s-AI-site-builder), [Squarespace Blueprint](https://www.squarespace.com/blog/blueprint-ai-website-builder), [Lovable pricing](https://lovable.dev/pricing), [Puck editor](https://puckeditor.com/docs/editor/overview), [Puck AI](https://puckeditor.com/platform/ai), [Builder AI](https://www.builder.io/c/docs/visual-editor-ai), [Carrd](https://carrd.com/pro), [Framer pricing](https://www.framer.com/pricing), [Kickresume](https://www.kickresume.com/en/online-web/), [PortfolioOS](https://www.portfolios.chat/), [Gitfolio](https://gitfolio.dcoder.io/), [Contra](https://contra.com/portfolios), [Webstudio](https://webstudio.is/features).

### The most consequential update: Relume

Treating Relume as only a sitemap or wireframe tool would now be outdated. Its August 2026 Publish announcement targets freelancers and agencies serving businesses, including collaboration and ongoing site improvement. Its November 2026 export announcement includes custom components and Next.js/Vite export. Exported code does not remain synchronized with subsequent Relume edits, and exported forms are not connected automatically. Those are relevant workflow limits to examine, not proof that MyDevStudio already solves them better. [Publish announcement](https://www.relume.ai/whats-new/relume-publish-has-landed-in-beta), [custom components and export](https://www.relume.ai/whats-new/custom-components).

Do not respond by racing its component count. Use the same approved client brief in MyDevStudio and the prospect's strongest existing alternative. Observe time to useful content, manual corrections, ability to make a later edit, publication confidence and total cost. No such comparative hands-on benchmark was performed in this review.

### What is not sufficient differentiation

“AI website builder,” “React components,” “manual plus AI editing,” “many templates,” “resume to website,” “chat with my portfolio,” and “export your site” are all insufficient as standalone positioning. They can support a good product; they do not establish why a specific customer should choose it.

A feature need not be globally unique to create a business. MyDevStudio needs a specific group that finds the complete workflow preferable, a credible way to reach them, and economics that support ongoing service. Claiming a moat before that evidence would be premature.

## 6. What public user discussions suggest

Three recurring issues are worth testing, with careful limits:

1. **Unpredictable repair cost.** A Lovable discussion describes credits consumed repairing generated changes. Replies also report good experiences and suggest workflow differences. The hypothesis is that bounded edits, visible scope and predictable recovery may matter to some users. The thread does not establish that most Lovable users are dissatisfied. [Discussion](https://www.reddit.com/r/lovable/comments/1xknspm/does_anyone_else_burn_through_lovable_credits/).
2. **Finishing and maintaining content.** A freelancer describes having content and coding ability but struggling with the last steps of a portfolio. Other replies use ordinary templates successfully. The possible need is help turning real work into finished, current evidence; it is not necessarily a more powerful layout editor. [Discussion](https://www.reddit.com/r/Freelancers/comments/1seti50/how_do_you_keep_your_portfolio_site_updated/).
3. **Client editing and handoff.** A Webflow discussion raises the effort of moving clients to a new editing workflow. Replies also praise the newer editor. This supports investigating who will maintain a delivered site, not assuming all existing builders lack workable client editing. [Discussion](https://www.reddit.com/r/webflow/comments/1tvsoex/next_steps_on_editor_legacy_for_customers_ideas/).

These are interview prompts, not market-size estimates, demand validation or proof of willingness to pay. Negative search results are especially easy to overinterpret because dissatisfied people are more likely to post detailed complaints.

## 7. Which customer to test first

| Candidate | Why it could fit | Main difficulty | Recommendation |
| --- | --- | --- | --- |
| Independent technical consultants and specialist freelancers with a current client-facing need | Reuses portfolio/CV work; rich project evidence; a clear services/contact outcome | Many can build their own site; updates are episodic; willingness to pay is unproven | First hypothesis if directly reachable |
| Small agencies or independent designers delivering professional sites | Repeated delivery, explicit project budgets and maintenance needs | Strong competition; agency permissions, collaboration and generic client handoff are not established | Alternative first hypothesis if an actual partner has a suitable project |
| General job seekers/developer portfolios | Familiar content and existing product assets | Cheap/free alternatives; temporary demand; career outcomes depend on far more than a site | Useful personal product, weaker default subscription hypothesis |
| A local business vertical such as trainers or service providers | Concrete business action and repeatable content | Requires its own acquisition channel, integrations and support knowledge | Choose one only if there is a real access advantage |
| Everyone who needs a site plus daily personal apps | Large theoretical scope | Different buyers, jobs, data models and support burdens; unclear first purchase | Defer as launch positioning |

Choose based on reachable people with current projects, not the largest imagined market. Do not pool agency and consultant responses into one conversion rate. The buyer, delivery, price and recurrence differ.

An agency pilot can be founder-operated initially. The existing administrator-managed portfolio transfer path is not evidence that generic agency workspaces, collaborators or delegated client ownership already exist. Do not promise them before testing and implementing the relevant contracts.

If the main goal is personal utility or a strong engineering portfolio, a different success definition is valid: publish Yusuf's own useful site, maintain it successfully and document the engineering decisions. That can be worthwhile without pretending it validates a SaaS business.

## 8. Differentiation hypotheses worth testing

### A. Accurate case studies from approved evidence

For a professional, the difficult part may be explaining contribution and outcomes. Start with a structured interview: context, problem, constraints, personal role, decisions, outcome, evidence and publication permission. Distinguish a measured result from an estimate or a qualitative observation. Never invent business metrics, clients or testimonials to complete a template.

Use public links or explicitly approved pasted material first. Many experienced engineers cannot publish employer/client source code. Private-repository integrations are not required to test the value and should not be the default intake path.

The canonical profile/CV source already provides some reuse. A polished evidence-to-case-study workflow and claim-level provenance would be additional product work. Start as an assisted process and automate only the repeated steps. Gitfolio already markets code-derived content, so this is a hypothesis about quality and workflow, not an uncontested category.

### B. Safe, understandable editing

The existing document operations, revisions, explicit releases and reviewed AI proposals can support a reassuring experience: the user knows what changed, can inspect it, and deliberately publishes it. Finish the full journey and communicate the scope clearly.

Measure whether a new user can correct a real detail without disturbing another page or the live release. Do not spend AI credits on a simple manual text change. Avoid selling unrestricted generation when the verified schema only supports bounded proposals.

### C. A useful update after the initial launch

Test a small “add a recent project” or “update availability” process. Ask for the new facts, propose the relevant content changes, and let the owner review them. This is closer to the chosen customer job than building a general task manager to encourage daily engagement.

A consultant may update only every few months. Low editing frequency does not automatically mean low value. Measure continued use of the site and voluntary payment separately from editing usability and organic repeat editing.

### D. Clear conversion actions

A professional site should answer who the person helps, what evidence supports the claim and how to take the next step. Begin with a reliable contact link, existing booking destination or other appropriate external action. A builder cannot promise client acquisition merely because a button exists; distribution, credibility and the offer also matter.

Avoid building a calendar, CRM, form platform or payment system simply to make the first call-to-action work. Adopt an existing service when it satisfies the pilot. Implement an owned workflow only when customers encounter a repeated, valuable limitation.

### E. Trust and ownership as supporting qualities

Explain draft versus public content, export limits, cost, cancellation and ownership in plain language. Verify the import/export paths already present before expanding them. Source JSON export is not the same promise as a fully editable React project with all provider integrations intact.

These qualities can make a product easier to choose and recommend. They remain copyable. A stronger long-term advantage would come from repeat customer access, a well-understood specialist workflow, useful templates shaped by actual projects and reliable support economics.

## 9. Product and UX improvements

### Preserve the short start

The title-only Create page action is an approved and implemented baseline. Keep it. Offer an optional recommended starter or approved-content intake beside the blank path. Do not introduce a mandatory six-step questionnaire or force users to understand section taxonomies before seeing a useful draft.

For the pilot, curate two or three purposeful compositions from existing work. For a consultant, that might be a focused service page, a case-study page and a compact professional profile. These are proposed pilot compositions, not a claim that more starter templates must be built from zero.

### Make one promise on the homepage

The homepage requirements currently span examples, themes, section exploration and several product stories. It is plausible that this dilutes the first decision, but no conversion experiment was performed. Test whether a prospect can explain who the product serves and what they would get after seeing the first screen.

Lead with one real example and a specific result. Put the broader design library and optional apps behind supporting navigation. Preserve the work; do not make every available capability part of the launch message. Use MyDevStudio consistently in customer-facing language and expose PageForge terminology only where it helps the customer.

### Review the complete journey

Observe content entry, first draft, meaningful edit, save/reload, preview, publication, anonymous viewing and a later update. Record where a user asks for help, makes an incorrect assumption or cannot tell whether an action succeeded.

Current Figma visual quality was not inspected. The next visual review should check keyboard operation, focus, form labels, small screens, text scaling, empty/error states, contrast and reduced motion in the real journey. Do not add animation to solve an unobserved usability problem.

### Reduce documentation conflicts

The canonical Studio route is /studio/sites/{siteId}, while older references show /{handle}/studio. Current portfolio examples use /portfolios/examples/{slug}, while older HTML uses /p/examples/{slug}. Fitness and installed-app routes also have legacy examples. These are verified documentation inconsistencies, not demonstrated runtime bugs.

Label old examples and point implementers to the canonical contract. Give each task a design/version reference and a status with evidence: implemented, fixture-verified, provider-verified, deployed, customer-observed. Do not introduce a second competing backlog. [Engineering handoff](https://app.notion.com/p/42c31f7bdb56814a8bf5c33f12a9e35d).

## 10. Technical priorities using the existing plan

| Order | Work | Existing reference | Finish line |
| --- | --- | --- | --- |
| 1 | Confirm a working deployed revision and classify browser failures | PFG-010, PFG-017 | A recorded commit serves the selected journey; fixture failures are distinguished from product regressions |
| 2 | Prove create, edit, save, publish, update, withdraw and restore | PFG-007–010, PFG-014 | New owner and unrelated visitor complete the journey on desktop and mobile; draft edits preserve live output |
| 3 | Define pilot publication scope; implement per-page audience before mixed privacy | PFG-033 | Public-only pilot has explicit site-wide review; mixed sites require audience checks across routes, aliases, navigation, discovery and assets |
| 4 | Complete a small starter/content path | PFG-012–014, PFG-026–027 | Approved real content and media produce a coherent site with a working intended action |
| 5 | Verify payments for the chosen commercial promise | PFG-016 | Sandbox lifecycle evidence and explicit live-mode readiness before automated paid subscriptions |
| 6 | Verify quotas and operating visibility | PFG-015, PFG-017 | Concurrent limits, retries and downgrade preservation checked; availability/errors and per-success costs visible |
| 7 | Evaluate configured AI if included in the offer | PFG-021–022 | Real provider outputs preserve facts, respect scope/revisions and have measured cost and failure behavior |
| 8 | Verify custom domains if sold | PFG-023 | Ownership, conflicts, DNS/TLS, canonical routing, removal and fallback proven |
| 9 | Extend composition when the selected page needs it | PFG-107–117 | Reader-first migration and atomic editing preserve old drafts/releases; one representative mixed page works before expansion |
| 10 | Expand AI against the proven document model | PFG-118–119 | Preview/apply/undo operates on valid targets, with rejected stale or invalid proposals |

PFG-120–124 media, motion, custom-section and reference-page work should be sequenced behind a demonstrated use case. PFG-124 also needs the license check described below before asset reuse. The queued interface translation work should remain after the core flow as already directed; preserve the translation architecture and add languages when the first audience requires them.

Do not introduce a Puck rewrite now. Its capabilities are useful context if a concrete editor bottleneck cannot be solved economically. The substantial existing engine makes migration a consequential project requiring evidence, not a shortcut justified by a competitor feature list.

### A small AI evaluation pack

Use approximately 20 representative briefs as a diagnostic sample, not a statistical guarantee: sparse input, complete input, missing metrics, conflicting dates, unsupported requested components, sensitive material that must stay out, stale revision, failed provider and canceled request.

Measure schema validity, unsupported factual claims, edits outside the requested scope, manual correction time, successful reviewed application and total cost per useful result including retries. Record failures honestly. Extend generation coverage only when the current limited contract is reliable and customers require more.

## 11. Reuse, licensing and operational boundaries

### One active product repository

Use pageforge-ai for historical template/data/presentation ideas that are genuinely missing. Its AIWebsiteGenerator and CodeExporter contain simulated behavior rather than a production implementation. Selected server URL-fetch/proxy routes also lack a visible private-address/host guard, creating a source-level risk if deployed. No exploit was attempted. Do not copy those handlers or old client-only auth assumptions into the current product. [Historical generator](https://github.com/yusufyilmz/pageforge-ai/blob/82ee192f7b9125bf42b899fb3e356c2be4983eb2/src/components/page-builder/AIWebsiteGenerator.tsx), [historical proxy](https://github.com/yusufyilmz/pageforge-ai/blob/82ee192f7b9125bf42b899fb3e356c2be4983eb2/src/app/api/og/proxy/route.ts).

### Check the exact source license before commercial template reuse

Once UI Core/Starter and Magic Portfolio do not have interchangeable licenses. The current official agreement lists Core/Starter under MIT, Magic Portfolio under CC BY-NC 4.0, and separate Pro terms that restrict specified SaaS/template-service and competing-product uses. Buying a Pro license should not be assumed to authorize redistribution inside a commercial site builder. [Official license agreement](https://once-ui.com/license-agreement), [Magic Portfolio product](https://once-ui.com/products/magic-portfolio).

Inventory the exact code, design and assets intended for reuse, their versions and license terms. Obtain appropriate permission or independently implement from general inspiration when required. This is a published-terms issue to resolve before reuse, not a claim that all Once UI assets or all current project designs are prohibited. No legal finding of infringement was made.

### Operate the promise being sold

Use existing rollout flags/events and abuse-reporting foundations. Verify the hosted configuration, a minimal error/availability alert, a rollback/restore path and a support contact. Know which customer content is public, which is draft-only and which third parties receive it. Add the customer-facing terms and data handling necessary for the actual offer without building an elaborate compliance program unrelated to a five-site pilot.

## 12. A focused validation plan

These are proposed decision rules, not industry benchmarks or work already performed.

### Step 1: Choose one reachable cohort

Recruit around 10 qualified prospects in one segment. Qualification means a current website/content need, relevant material, decision authority and a realistic time to use the result. A friend saying the demo looks good is not the same evidence.

Ask about the last actual site update, what triggered it, how it was done, what was difficult, what it cost, and what happens if they leave the site unchanged. Ask to see the current workaround. Avoid asking only whether they like AI or would hypothetically use a free product.

Compare consultants and agencies in separate small discovery groups if needed, then select one for the delivery experiment. Do not build agency collaboration before an agency has a real project for it.

### Step 2: Obtain a concrete commitment

Offer a bounded deliverable, a clear deadline and a price that accounts for work. A suggested early decision rule is three paid commitments from roughly ten qualified prospects in one cohort. The sample is too small to estimate market conversion; the purpose is to make the decision harder to rationalize with compliments.

If no one commits, record the reason: insufficient urgency, unconvincing output, wrong segment, poor access, price or trust. Revise that variable before expanding the component library. A failed offer does not prove that no market exists, but it does weaken the case for building more without learning.

### Step 3: Deliver about five real pilot sites

Use approved customer content. Record founder work, customer active time, waiting time, revisions and support separately. Verify every intended contact/download/booking action. Invite the owner to make a real necessary edit without coaching; a proposed usability target is four of five completing it within ten minutes.

A prompted edit measures usability, not organic retention. Published factual claims should be owner-approved. No private client information should enter the public release simply because it appeared in an input document.

### Step 4: Follow continued value

Look for relevant sharing, continued public use, meaningful inquiries where observable, voluntary ongoing payment, referrals and subsequent needed updates. For an agency, a second suitable delivery project is stronger evidence than daily dashboard activity. The first six weeks may reveal activation and support problems, but may be too short to establish natural retention for professionals who finish projects infrequently.

An assisted service purchase validates that service. It does not yet validate a self-service subscription. Record which parts users can perform alone before drawing that conclusion.

## 13. Pricing and economics

Do not adopt a permanent price list from an earlier conversation. No current demand or delivery-cost evidence supports one.

Useful advertised anchors as checked on the research date are Carrd Pro Standard at $19/year, Framer Basic at $10/month billed yearly, Relume Launch hosting from $12/site/month billed yearly, and Lovable Pro at $25/month with 100 monthly credits. These are different products and scopes; they are not interchangeable baskets or a ceiling on the value of an assisted service. Taxes, currency conversion, promotions and add-ons can change the total. [Carrd](https://carrd.com/pro), [Framer](https://www.framer.com/pricing), [Relume](https://www.relume.ai/), [Lovable](https://lovable.dev/pricing).

Keep two economic models separate:

| Model | What the buyer pays for | What must be measured |
| --- | --- | --- |
| Self-service subscription | Hosting, editing, useful ongoing capabilities and confidence | Activation, recurring cost, support minutes, voluntary continuation and acquisition effort |
| Assisted launch/delivery | Interviewing, selecting evidence, writing, design judgment, revisions and publication | Total delivery hours, scope changes, customer chasing, domain support and margin per project |

An illustrative quote experiment could be €15/month for a genuinely self-service offer, or a separately scoped €299 setup offer plus clearly priced ongoing hosting. These are hypotheses, not a recommended permanent price list. Do not use the setup number if the estimated work makes it uneconomic.

For example, four setup hours valued internally at €50/hour already consume €200 before other costs and revisions. At €15/month, 100 customers produce €1,500 monthly revenue and 500 produce €7,500, before costs and taxes. Thirty support minutes per customer valued at that same illustrative hourly rate would cost €25 each, exceeding the €15 price. These are arithmetic examples, not revenue forecasts or the user's supplied rates.

Measure contribution per customer as revenue minus payment fees, allocated hosting/storage, AI usage, refunds and support cost. Count failed generations and retries. Do not promise unlimited expensive AI before measuring actual usage and abuse behavior.

## 14. Distribution before a broad launch

Start where qualified prospects can actually be reached. The research did not establish an existing audience, agency partner or customer pipeline.

For the professional hypothesis, seek people with a current trigger: a new independent practice, a changed service offer, a recently finished project or a site that no longer supports their outreach. Use a short conversation about their current material and process. For the agency hypothesis, seek one real upcoming client delivery and compare the work against the agency's current stack.

Build public examples from permissioned work once pilot results exist. Explain what improved, how long the process took and what the owner can now update. Avoid invented testimonials, unsupported conversion lifts and generic pages claiming to be the best AI builder.

Broad paid acquisition, a large launch event, template SEO at scale, affiliate programs and a marketplace should follow evidence that the first users activate and the offer is worth paying for. A launch spike can produce traffic without solving an unclear customer promise.

No outreach was sent in this review. Drafting a message and sending it to someone are separate actions requiring the user's explicit authorization.

## 15. Decision milestones for the next three months

With no capacity or budget target, use these as an order of work rather than a delivery-date promise.

| Milestone | Work | Evidence required to proceed |
| --- | --- | --- |
| 1. Credible alpha | Narrow the promise, repair the critical journey, confirm the deployed revision, define public-only scope or complete audience controls | A new owner publishes approved content and a visitor uses the intended action; no unresolved ownership/publication failure |
| 2. First customer evidence | Conduct focused discovery and offer a bounded paid pilot | Concrete commitments from the chosen cohort, with objections and alternatives recorded |
| 3. Useful delivery | Deliver approximately five sites and observe editing | Working real sites, measured delivery/support time and owners able to make meaningful changes |
| 4. Choose the business | Compare assisted value, independent use and continued willingness to pay | A decision to productize self-service, operate a delivery service, test a different segment or keep a personal/open product |
| 5. Expand deliberately | Build only the repeated valuable limitation | A customer-linked reason for nested layouts, broader AI, agency handoff, additional languages or one optional app |

Do not spend the full three months preparing to talk to users. Discovery can begin while release verification is being completed. Do not take payment for capabilities or delivery terms that cannot be met.

## 16. Metrics and stop conditions

Track qualified prospect, meaningful commitment, real-content draft, reviewed publication, successful intended action and continued use. Keep the denominator visible. A funnel from ten qualified people is different from ten thousand untargeted visits.

Product metrics should include time to useful draft, time to approved publication, independent-edit success, unapproved factual claims, publish/save failures, recovery success, support minutes and cost per useful AI result. Existing event infrastructure can be extended; no new analytics platform is inherently required.

Do not use daily active users as the primary measure for an occasionally updated professional website. Separate organic repeat edits, prompted usability tests, hosting value and agency repeat delivery.

Reconsider the commercial direction if repeated qualified prospects have no urgent problem, prefer existing tools after a fair comparison, will only accept free work, or require services that cannot be priced profitably. If people pay for Yusuf's editorial/design help but avoid the editor, that may support a service business while leaving self-service demand unproven. If the main value is personal utility and engineering learning, state that goal explicitly and avoid accumulating commercial-platform obligations without reason.

## 17. Final decision

The project has enough technical substance to justify a focused test. It does not yet have evidence that the broad platform is a business.

The next improvement should connect existing work to a real person's approved, published result. Use the current repository and existing Notion tickets, resolve the specific release risks, and recruit a small cohort with an immediate need. Keep advanced composition, broader AI and personal apps available as future options, with customer evidence deciding their order.

The accompanying action list translates this recommendation into prioritized work and explicit finish lines. The coverage file records exactly which documents were read and which parts of the review were partial or blocked.
