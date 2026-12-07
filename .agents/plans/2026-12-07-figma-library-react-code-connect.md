# MyDevStudio — Unified Figma library, React reconciliation and Code Connect plan

**Date:** 2026-12-07. **Status:** consolidated execution plan; implementation and current verification remain open. **Canonical destination:** `.agents/plans/2026-12-07-figma-library-react-code-connect.md`. **Coordinator:** Planner / Design Director.

## Consolidation and continuity

This is the single active execution plan, replacing the execution queues in the December 5 Figma library reconciliation plan and December 7 UI reconciliation plan. The December 6 audit report and JSON remain evidence inputs, not separate execution plans. Preserve the prior documents and their historical completion evidence until the coordinator has migrated any additional local-only changes; mark superseded plans read-only with a pointer here rather than deleting them. Do not start a parallel checklist in either prior plan.

- Historical master: [2026-12-05-figma-library-reconciliation.md](2026-12-05-figma-library-reconciliation.md), especially Section 18 and its evidence.
- Baseline audit: [2026-12-06-figma-ui-coverage-audit.md](https://github.com/yusufyilmz/devhub-showcase/blob/5cfa8f6532de65c9e20d56d117a791d250241da4/.agents/plans/2026-12-06-figma-ui-coverage-audit.md).
- Shared machine-readable evidence: [2026-12-06-figma-ui-coverage-audit.json](2026-12-06-figma-ui-coverage-audit.json) (large JSON: never read it whole; search it with `pnpm --silent lookup ledger "<query>"` or query with `jq` per [Figma ledgers](../../docs/designs/figma-ledgers.md)). Family inventory: [2026-12-07-figma-ui-family-ledger.json](2026-12-07-figma-ui-family-ledger.json). Refresh the audit ledger in place, retaining historical snapshots/provenance; do not generate a competing inventory. The December 7 UI plan is incorporated below; the standalone download need not be added to the repository.

The original master and evidence files were inspected on remote main, and the December 7 plan was incorporated from its updated Markdown file. Local uncommitted changes, current Figma approval decisions and current tool availability still require checkout verification. Relative links assume the final file is placed in `.agents/plans` beside the existing evidence files.

## Goal and scope

Bring the existing React design system into parity with the improved MyDevStudio UI Figma page, then connect canonical components and supported variants to their real public React APIs. Figma is the visual specification; repository contracts, package ownership and behavior are the implementation specification. Scope covers the UI page, shared section foundations and authorable/built-in section families, auxiliary legacy/vendor primitives and reusable masters in Pages/Templates. Page-level and template-level integration is a dependency and verification step, not authorization to redesign or implement every complete application page. Keep page-specific implementation in the corresponding product/ticket plans. Do not stage, commit, push, publish Code Connect, deploy, or modify approved Figma designs without authorization. Keep existing consumers, accessibility, public exports, data boundaries and unrelated changes intact.

## Source of truth and design acceptance

- Current approved native Figma masters determine visual appearance, spacing and composition. Current React source, schemas, registry, public APIs and consumer behavior determine functionality. Existing tokens govern theme implementation.
- Preserve verified shipped-renderer reference designs, accepted masters, linked instances and stable IDs. An improved but unapproved design is a proposal, not a production requirement. When code/design differ, classify the gap as code change, native design correction, approved proposal implementation, intentional divergence, or blocked. Never automatically implement unsupported product behavior or persisted fields from a mockup.
- Existing Storybook and app screenshots provide evidence, not independent sources of visual requirements. Preserve approved designs and do not silently promote proposals.
- Native design work is allowed only after the relevant audit disposition and authorization; code and mapping work is gated per family, not by global redesign. Do not let one blocked family stop unrelated accepted work.
- A family is accepted only with design quality (hierarchy, composition, accessibility, responsive/theme consistency), native craftsmanship (actual master/set, auto layout, reusable instances, text/component properties, semantic variables, meaningful layers), and source/interaction parity. A numeric score, static screenshot, or existence of a mapping alone does not satisfy these gates.

## Historical evidence and reconciliation baseline

The December 6 audit reported the following at main `a3209b27149d8f7a423d3451b644b88365b5d744` plus its captured working-tree state. These are historical observations, not the current coverage denominator:

| Evidence                                                              | Historical result |
| --------------------------------------------------------------------- | ----------------: |
| Implementation modules scanned                                        |               712 |
| Resolved source entry points                                          |               203 |
| Unique public source-owned visual declarations                        |               671 |
| Local-only visual declarations                                        |                50 |
| Public declarations with local native mapping                         |                64 |
| Public declarations with structurally corroborated native counterpart |                19 |
| Public declarations with specimen-only evidence                       |                 3 |
| Ambiguous public declarations                                         |               102 |
| Public declarations with dedicated design absent                      |                 1 |
| Public declarations unlocated in that pass                            |               482 |
| Existing colocated templates / unique target IDs                      |           70 / 70 |
| Resolved public import references in templates                        |                82 |

83/671 (12.4%) was an evidence-based structural lower bound, not an actual design-to-code completion percentage. Local-only parts, vendor re-exports, providers, icons, compositions, and technical utilities need their own dispositions. The prior audit did not execute Code Connect CLI validation; live examples were read for Button, Card and Services, with mapping version `unknown`. Refresh the existing JSON ledger rather than reset the census, and record both source-to-design and design-to-source coverage.

### Historical execution status retained (December 5 master)

The following identifiers belong to the old plan and are retained as historical evidence only. They are not duplicate active checklist entries. Completed historical work is not erased, but changed source/Figma state requires targeted revalidation before a new task can be marked complete.

| Legacy ID | Recorded status | Unified successor / evidence |
| --- | --- | --- |
| W.1 | Complete historically | S1.1: original section Plans 4/6 reconciled with registries and Figma |
| W.2 | Complete historically | S1.3/S1.5: native proposals and responsive/themed specimens created |
| W.3 | Complete historically | S1.6: prior master/text-property read-back; preserve existing artifacts |
| W.4 | Open | S1.2–S1.6: remaining renderer, locale and state coverage |
| W.5 | Open | S1.6: playback and visual approval; unsupported playback remains explicit |
| P1.1 | Complete historically | P0.1/P0.3: source census, 721 unique visual declarations |
| P1.2 | Complete historically | P0.2/P0.4: Figma targets and public imports, 70 local templates, sample live reads |
| P1.3 | Open | P0.3: full contract comparisons and unresolved candidates |
| P1.4 | Open | P0.4/P6.2: consistency, docs and catalog checks |
| P1.5 | Open | P0.4: audit triage and native design authorization |
| P2.1 | Open | P1–P4: core shared UI |
| P2.2 | Open | S1.1–S1.6: section layouts and states |
| P2.3 | Open | P3.2/P4/T1.1: layouts, footer and feature masters |
| P2.4 | Open | P2.6/S1.6/T1.2: read-back, dependents and independent review |
| P3.1 | Open | P5.1: colocated mapping definitions |
| P3.2 | Open | P5.2/P6.1: CLI validation and project checks |
| P3.3 | Open | P6.4/P6.5: separately authorized external changes |

## Live discovery baseline

Figma: https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=116-794. Page ID `116:794`; file key `KAr3jKpPrQdfRX4tJ2lR1O`. Live metadata and React mapping queries returned the following on December 7. Component-node counts include variants and supporting components, not unique React APIs. Mapping queries include nested instances; an entry count is not a coverage percentage. The whole-page mapping query returned an empty map, so category-level queries were used.

| Category | Figma section ID | Component nodes | Mapping entries | Returned mapped families |
| --- | --- | --: | --: | --- |
| Guides & references | 663:5184 | 13 | Not queried | Reference-only unless reusable master |
| 00 Foundations | 762:10584 | 102 | 0 | None returned |
| 01 Buttons & actions | 663:5185 | 147 | 139 | Button, StudioButton, CTABlock |
| 02 Cards & presentation | 663:5186 | 63 | 97 | Card patterns, Button |
| 03 Forms & fields | 663:5187 | 79 | 9 | Button |
| 04 Menus & overlays | 663:5188 | 53 | 160 | Button |
| 05 Feedback & status | 663:5189 | 48 | 8 | Button |
| 06 Layout & surfaces | 663:5190 | 120 | 110 | Background, Button |
| 07 Planning | 663:5191 | 65 | 250 | Button, StudioButton, Card |
| 08 Social modules | 709:5418 | 35 | 194 | Background, Button |
| 09 Studio & editor | 860:16836 | 43 | 9 | Button |
| 10 Display | 945:18379 | 95 | 56 | Button, StudioButton, Card patterns |
| 11 Navigation | 945:18382 | 106 | 142 | Button, StudioButton, Card |
| 12 Chat | 989:37762 | 103 | 94 | Button, StudioButton |

Total component nodes including guides: 1,072. Do not use the raw mapping count as the denominator or numerator of canonical component coverage. Existing mappings must be inspected and preserved if correct. The live audit was structural, not a screenshot-by-screenshot visual certification.

Remote GitHub main inspected: `AGENTS.md`, UI package skill, create-plan skill and workflow, UI catalog excerpt, root and package manifests, Figma configs, canonical Button implementation. `packages/ui/AGENTS.md` returned 404 on main; check scoped files in actual checkout. The root manifest already installs `@figma/code-connect` via `catalog:`. `figma.config.json` includes `packages/ui/src/**/*.figma.ts` and excludes `packages/ui/src/core/*.shadcn.figma.ts`; `figma.shadcn.config.json` includes the latter. Current `packages/ui/src/buttons/button/Button.tsx` is canonical, not `packages/ui/src/core/button.tsx` (404). Existing mapped files include `packages/ui/src/buttons/studio-button/StudioButton.tsx`, `packages/ui/src/cards/card/Card.tsx`, `packages/ui/src/sections/cta-section/CTABlock.tsx`, and `packages/ui/src/layout/background/Background.tsx`; validate actual paths and exports before modifying mappings. No local checkout, CLI execution or component-by-component visual QA was available in the December 7 audit.

**Ownership update (user-confirmed, December 7):** Chat presentation components have moved to `packages/ui/src/chat`. This supersedes the older remote repository paths and skill guidance for chat UI. Verify the current checkout, public exports, consumers, and any remaining feature-specific companion composition ownership before implementation. AI workflows, model integration, streaming services and authorization remain in their existing owning service layers; this plan does not migrate them. The relocated files have not been independently inspected.

## Agent roles and coordination

- Planner (GPT): owns inventory, dependency graph, task allocation, decisions and merge-order coordination. Assign one owner per file, avoid duplicate work, and reconcile checkpoints with live state.
- Design auditor (Sonnet): read-only Figma inventory, screenshot and property capture, component/variant mapping specification, visual comparison. Use actual node IDs, identify duplicates and reference specimens. Do not redesign approved masters.
- Implementation agents (Codex or Sonnet coding): one isolated batch/worktree per group, update actual owner packages, preserve callers, add stories and tests, provide verified evidence. No overlapping changes to shared manifests or token files; coordinator handles those.
- Independent reviewer (Opus or GPT): assess API, semantic tokens, accessibility, fidelity, responsiveness and existing consumer regressions; reject incorrect mappings.
- Code Connect agent (Opus/Codex): owns mapping files and configuration after implementation approval. Parse and dry-run, then only publish with explicit permission. Verify Dev Mode snippets on approved source revision.

Models are proposed assignments, not a requirement to use a specific vendor. Agents should load available repository and specialist skills and keep one authoritative plan. No concurrent publication.

## Execution sequence and dependencies

1. Phase 0 refreshes the existing source/design ledger, resolves approval and ownership, and establishes the baseline.
2. Phase 1 establishes the serial foundation and Button pilot. Phase 2 then permits parallel primitive work with one owner per file. Phase 3 and Phase 4 depend on the relevant verified primitives, not necessarily every unrelated group.
3. Sections work (S1) can inventory in parallel from Phase 0, but implementation and mapping depend on accepted section foundations and their actual shared UI dependencies. Sections are not to be redesigned merely because shared controls are updated.
4. Pages/Templates integration (T1) depends on the relevant completed UI and section families. Check linked instances, real app consumers and missing reusable pieces. Complete page redesigns and data/feature delivery remain separately scoped.
5. Mapping authors may prepare family-level drafts as soon as the relevant code and design are independently verified; Phase 5 validates the complete mapping set and eliminates duplicates. Phase 6 verifies the integrated result and gates publication on explicit approval.

Assign one writer to shared manifest, token, global stylesheet, barrel, registry, evidence ledger and mapping configuration files. Other agents submit specific proposed edits to the coordinator. Work in non-overlapping worktrees/branches only when authorized; never overwrite existing dirty work or create conflicting Figma edits. Record worktree, base revision, assigned family IDs, dependencies, and evidence. Stop when tasks are done or blocked; no background retries are assumed.

## Phase 0: refresh existing audit and inventory

Confirm `pwd`, `git rev-parse --show-toplevel`, `git status --short`, Node/pnpm versions, selected worktree and base revision. Read root and scoped `AGENTS.md`, `DESIGN.md`, `docs/conventions.md`, `docs/architecture.md`, `.agents/skills/create-plan/SKILL.md`, `.agents/skills/developing-ui-package/SKILL.md`, Storybook and owner-package skills; use lookup for bounded catalog discovery. Read active Design Director skill if present; for native design work load the applicable official Figma skills (`figma-use`, `figma-generate-design`, `figma-generate-library`); for implementation load `figma-design-to-code` and for Code Connect use the available specialist guidance and installed CLI reference. Read `mydevstudio-sections`, `mydevstudio-product-direction`, and affected owner-package/Storybook skills before their tasks. Inspect existing plans and relevant Notion tickets; avoid duplicating work.

Refresh the existing December 6 report and JSON ledger; do not repeat already verified evidence unless its source, node, or contract changed. Enumerate canonical Figma component sets and standalone masters under the UI page, Sections, Pages, Templates, legacy/vendor Components and Primitives, Icons, and auxiliary typography/color references. Classify archived/Trash content separately. Use the existing ledger schema where possible and record a new source digest and Figma snapshot. Record per family: stable ID/key, category, Figma URL, set and variant IDs, property names/types/options, linked instances vs masters, screenshots (light/dark/cyan plus relevant responsive specimens), semantic tokens, source/export, actual props, existing story/test, current Code Connect file and live mapping, dependency list, gap, owner and next action. Use the existing `2026-12-06-figma-ui-coverage-audit.json` ledger and its Markdown report; retain the old observations as dated evidence and update the current baseline. Every public visual declaration needs a disposition, not necessarily its own Figma master, and every canonical active master needs an owner and disposition. Track design approval, structural match, code parity, test status, local mapping parse, publication and live read-back separately. Map only eligible reusable targets; never treat nested instances as independent coverage. Do not store credentials or temporary asset URLs. Reconcile shadcn masters and custom masters that map to the same API. Label each family `MATCH`, `UPDATE`, `CREATE`, `COMPOSITION`, `REFERENCE`, or `BLOCKED`; distinguish source mapping from live publication. For a `CREATE`, prove no existing component can serve. Exclude only documented guide/example frames, redundant instances and design-only assets. Never count them as missing code connections.

For Chat, inspect `packages/ui/src/chat`, the current UI manifest and barrels, relocated stories/tests, and callers. Search for stale references to the former assistant chat UI paths and exports in mappings, catalogs, and agent guidance; distinguish intentional service imports from stale presentation imports. Coordinate necessary export or documentation corrections with the migration owner and do not duplicate or move components back.

Inspect mapping files with `git ls-files '*figma*'`, `rg -n 'figma\.connect|@figma/code-connect'`, and compare configs, scripts and published records. Snapshot actual variant mappings and identify stale node IDs, wrong import paths, snippets and prop values. Review inventory with coordinator before parallel coding. Inventory exit: every canonical family accounted for, owner and dependency known, explicit exclusions and unresolved conflicts documented; baseline tests recorded.

## Phase 1: primitives and tokens (serial critical path)

### 00 Foundations (`762:10584`)

Reconcile typography, semantic color tokens, spacing, radii, shadows and base shadcn masters. Verify exact source contracts in `packages/ui/src/styles`, `src/theme`, `src/core`, and specialized groups. Preserve all supported themes and accents, not just cyan. Never hardcode colors to match one screenshot; use Tailwind utilities and existing tokens, update shared token definitions only where intentional. Review token changes across consuming applications and Storybook. Typography and reference swatches are not necessarily React components; map genuine reusable primitives only. Audit old shadcn master `1:85` against the canonical public Button and confirm other primitives use real exports.

### 01 Buttons and actions (`663:5185`)

Pilot Button and StudioButton; inspect `src/buttons/button/Button.tsx` and `styles.ts`, public `@shared/ui/button`, other source contracts, stories and all consumers. Reconcile approved variants, size, leading/trailing icons, focus, hover, pressed, disabled/loading and `asChild`; preserve native form semantics. Then IconButton, toggle family, ScrollButton and CTABlock (actual owner verified). Keep interactions CSS/native where appropriate; do not introduce a hover prop just for Figma. Existing published Button/StudioButton snippets must be checked, not blindly replaced. Pilot exits only when stories and tests pass, snippets import canonical components, and a reviewer accepts visual parity; no publish without approval.

## Phase 2: independent primitive groups after foundation gate

All tasks follow the per-family recipe below. Parallelize only nonoverlapping paths.

| Batch | Figma category | Candidate families and source groups |
| --- | --- | --- |
| P2.A | 02 Cards | Card foundation, project carousel, reveal, hover, card group, CatalogItemCard, MetricCard; `packages/ui/src/cards`, core carousel, owner package for domain wrappers |
| P2.B | 03 Forms | Input/TextField/Textarea, radio, native select, OTP, labels, form controls, tabs, calendar control, slider, ProductOptionSelector; `src/forms`, `src/core`, owner package for commerce composition |
| P2.C | 04 Menus | Dialog/AlertDialog, drawer, sheet, popover/disclosure, segmented control, command, menus, collapsible; `src/overlays`, `src/core`, `src/buttons` only where allocated |
| P2.D | 05 Feedback | Badge/Chip/Tag, avatar, progress, loading, alert/banner, empty, toast, status; `src/feedback`, `src/core` |
| P2.E | 06 Layout | Flex, divider, aspect ratio, scroll area, resizable, Paper, Background, layout recipes; `src/layout`, `src/core`; recipes are reference unless genuinely reusable |

Card uses the current discriminated `type` API and shared base props; do not create a new Card for every visual variation. Read `DESIGN.md#card`. Preserve labels, controlled/uncontrolled behavior, keyboard focus, escape/outside-click handling, screen reader semantics, animation and reduced-motion behavior. Assign cross-group dependencies to a single owner and have the coordinator reconcile conflicts.

## Phase 3: Display and navigation after primitive groups

- 10 Display (`945:18379`): List/ListItem, Code/InlineCode, typography/eyebrow, LogoCloud, Timeline, FolderStack, IFramePreview, map, media/embeds, data table and collection view. Inspect `packages/ui/src/display` and `src/core`, preserve external embed validation and consent rules. Use real responsive layouts and content states.
- 11 Navigation (`945:18382`): navigation controls, header/footer, navigation menu, sidebar controls/navigation, AppSidebar, portfolio navigation/site header, SectionNavigator. Inspect `packages/ui/src/navigation`, core sidebar/navigation menu, app and portfolio composition owners. Preserve active route, links, focus, keyboard behavior, mobile collapse, scroll/section navigation and permissions. Verify dark-mode boards by rendering existing instances; do not map review boards as components.

## Phase 4: feature-oriented UI after primitive and navigation gates

- 07 Planning (`663:5191`): event calendar and availability schedule, other planning masters identified by inventory. Generic calendar primitive is `@shared/ui/calendar`; existing event/day views are in `@shared/calendar` (`calendar-grid`, `day-agenda`, `event-row`, `agenda-details`, `task-form` exports). Board-specific compositions belong to their actual owner such as `@shared/trello`. Keep callbacks and data passed as props.
- 08 Social (`709:5418`): enumerate actual masters; reuse Card, Avatar, Button, media, status and typography; identify package ownership by code, not name. Do not add social backend or integration behavior as part of this visual sync.
- 09 Studio & editor (`860:16836`): SectionTreeItem, PublishVisibilityRow, preview/catalog media, PreviewFrame, WizardStepper, SearchFilterToolbar. Inspect `@shared/ui/pageforge`, layout/navigation, sections and `@shared/assistant/studio`/`portfolio` exports. Generic components may live in UI; feature-specific compositions stay with owner. Preserve drafts, reorder callbacks, visibility, owner/publish rules and unsaved state. No changes to backend or persistence unless separately approved.
- 12 Chat (`989:37762`): AIComposer/SuggestionCard, chat composer/input, starters, notes, companion avatars/controls/notices/guide, message bubbles, typing, chat window composition. Use `packages/ui/src/chat` as the canonical location for relocated chat presentation. Discover actual component folders, barrels and public `@shared/ui` imports from the current checkout; do not assume new export names. Verify companion ownership for any composition not included in the move. Reconcile chat stories, tests, and consumers in their current locations; preserve AI workflows and service-layer imports in `@shared/assistant`. Update stale Code Connect source paths and snippet imports to the verified UI package exports; do not recreate the old assistant UI structure. Reuse shared primitives; preserve streaming, keyboard submission, attachments, disabled/stop states, reduced motion, accessibility and privacy. No model or authorization changes. Fixtures only in stories.

## Per-family implementation contract (repeat for every family)

1. Read approved master/set and props with Figma tools, capture targeted screenshot(s). Confirm code source/export, styles, tests, stories, callers, and mapping. Do not use screenshot pixels as implementation assets.
2. Record expected diff and dependency. If already correct, validate and skip code changes. If missing, prefer composition or a minimal extension. Record any intentionally unsupported variant and why.
3. For changed behavior, write and run a failing colocated test first (red); for visual changes, create/update a Storybook variant fixture and capture baseline before change. Invoke repository-required Storybook component-docs/write-stories skills before editing if installed; record missing tools.
4. Implement minimal changes in owning package; semantic Tailwind utilities, existing theme tokens, typed props, styles/types modules and existing primitive dependencies. Preserve public contract and imports. If a necessary breaking change is identified, escalate with consumer migration plan rather than silently break it.
5. Run focused tests green, typecheck/lint, story interaction tests and visual comparison at relevant widths, states and light/dark/alternate accent. Check contrast, keyboard focus, disabled/invalid semantics, reduced motion, responsive overflow and current app consumers. Record commands/results and screenshot references. For new/changed features, update manual testing docs and relevant ticket instructions. Regenerate catalogs from source when exports/registry change; do not hand-edit generated files.
6. Reviewer accepts implementation; only then author/revise mapping. Use actual node URL, actual source file, actual public import, verified JSX props and nested reusable components. Map `enum`, boolean, text and instance props only when they correspond to real behavior; state like hover is CSS, not a fabricated API. Reuse set-level mapping where it correctly covers variants, use explicit variant restrictions only when necessary. Avoid mapping instances/review frames or duplicate records; retain existing valid connections. Parse, validate, and document expected Dev Mode snippet for representative variants. Escalate unsupported property mappings instead of guessing.

## S1: Section library reconciliation and implementation

This workstream incorporates the December 5 master plan's section phases and its original Plans 1–6. Inspect the active [Sections page](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=287-7464), the current authorable registry, built-in renderers, section fixtures, schemas and real owner package. Remote audit previously referenced `packages/config/src/sections/authorable-sections.ts`, `packages/config/src/sections/section-registry.ts` and `packages/ui/src/sections/live-section-preview/preview-examples.ts`; resolve actual current paths before editing. The older registry had 48 authorable families; do not hardcode this count. Infrastructure directories and dispatchers are not user-facing section families.

### S1.1 — Shared section foundations and preserved pilot

Inspect SectionFrame `117:410`, SectionHeading `117:332`, Card `117:474`, Button `118:856`, the current semantic variable collections and existing linked instances. Historical Services master `262:6256`, item `262:5874`, and [verified pilot `263:6086`](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=263-6086) must be preserved unless a concrete defect is demonstrated. Check the Services editorial layout against the current source, not a historical staged change. Establish actual renderer modes, content slots, default behavior, schema compatibility and section ownership. Capture a representative verified Storybook/React specimen and mapping read-back as the section benchmark.

### S1.2–S1.5 — Family batches

The following are historical discovery references and execution groupings, not assertions that designs are still missing. Inspect live masters and their latest approval status before deciding whether to reuse, update React, correct native design or hold a proposal. Each batch expands to every currently applicable registry family.

| Batch | Family scope and historical reference |
| --- | --- |
| S1.2 Core collections | Services, Timeline, Gallery Grid, FAQ; preserve prior Timeline reference `187:1324`, Gallery `188:1387`, FAQ `188:2259`; assess latest approved Timeline direction rather than superseded drafts. Reconcile cards, list, gallery, masonry, carousel, accordion, tabs only where supported. |
| S1.3 Identity / editorial / media | Heading, Text, Legal Text, Table of Contents, About Hero, About, Hero, Profile, Team, Quickstart; [Plan 2 `272:6430`](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=272-6430). Showcase, Video, YouTube, Instagram, Pinterest, Blog Page, Posts Grid, Clients, Awards; [Plan 3 `271:6430`](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=271-6430). Projects is an authorable family distinct from built-in Portfolio Projects. |
| S1.4 Offers / conversion and structured collections | CTA, Pricing, Plans, Shop Items, Menu, Contact Form, Contact Info, Newsletter, Calendar Link, Map; [Plan 4 `329:9547`](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=329-9547). Careers, Dashboard, How To, Property, Social Links, Studies, Technical Skills, Work Experience; Plan 5 historical proposals `325:9194` through individually recorded boards in old master. Reuse Timeline collections and items where actual behavior permits. |
| S1.5 Portfolio and remaining registry | About Me, CV Download, Education, Experience, Portfolio Projects (singular project-section), Referrals, Reviews, Skills, Summary, Languages preview where supported; [Plan 6 `329:9551`](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=329-9551). Also remaining authorable families such as custom, accordion, tabs, features, testimonials, stats and any newly registered families. |

For exact historical review/master IDs, see the preserved December 5 master evidence table. Key earlier proposal references include Services `283:7710`/`284:7770`, About/Team `284:7881`, Projects/Blog `284:8128`; preserve and classify rather than assume approval. Prior Plan 4/6 evidence reported 120 primary specimens and 96 nested instance checks, 19 local Storybook family stories and five alternate stories, but full renderer coverage, prototype playback and Code Connect remained open. Do not claim those historical results apply to the current revision.

For each family apply the per-family contract. Include real renderer branches, fixture content, supported content schema and defaults. Use current stable section IDs and avoid introducing arbitrary component paths, script/HTML or unapproved persisted fields. Verify long Turkish copy, missing media/consent/failure states, responsive grids/masonry, keyboard and reduced motion where relevant. Keep Review moderation separate from portfolio-facing Referral, respect public project filtering and owner/privacy controls. Preserve existing behavior of newsletter links, contact email actions, calendar links and map/embed consent unless a separately approved product change specifies otherwise. Do not duplicate reusable Card, SectionFrame, Timeline, or media primitives.

### S1.6 — Section acceptance gate

Review 1440, 768 and 375 px where layout changes, light/dark and an actual supported alternate palette (historical examples included Copper and Cyan), long localized content and applicable hover/focus/pressed/disabled/loading/empty/error/expanded states. Distinguish Figma static state specimens, actual prototype playback, and React/Storybook interaction evidence. Where the connector cannot author or verify interaction playback, record a blocker or documented non-applicable disposition rather than mark it passed. Inspect actual masters, variable/style bindings, nested instances and exported component/prop compatibility; verify renderer and existing consumer regressions. Use Code Connect for canonical reusable section masters and meaningful variants, not every review frame or page screenshot. Close open original W.4/W.5 scope only with fresh evidence or explicitly approved disposition.

## T1: Pages, templates and integration handoff

Read [Pages](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=103-314), [Templates](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=527-314) and [legacy header/footer references](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=106-314). Preserve approved page/template compositions and IDs. Audit linked component consumers across desktop/mobile, PageForge create/editor flows and optional app pages (Calendar, Tasks, Board, Fitness, Assistant, Jobs as applicable to current tickets). Review footer and header responsive/platform/profile variations and retain old code-backed reference until the native replacement has verified parity. Inspect actual app ownership, navigation, permissions, visibility and privacy without changing product rules.

Where an eligible reusable master is found only on a page/template, include it in the ledger and assign its actual code owner. Page-only frames, template preview boards and nested instances are not automatically Code Connect targets. Record missing dependencies for separate PageForge implementation tasks, not duplicate whole-screen development in this plan. Verify representative live app pages and templates with new shared components before final rollout. Hand off unresolved page-specific UX or feature decisions to the relevant ticket/plan.

## Phase 5: Code Connect configuration and rollout

Keep current two-config separation. The shadcn config specifically owns `packages/ui/src/core/*.shadcn.figma.ts`, while the custom config excludes those. Do not publish the same node/React label from competing configs. Decide canonical source per master; multiple Figma master sets can map to the same verified component if intentional. Prefer existing `.figma.ts` convention and repo-managed definitions rather than untracked MCP-only mappings. Inspect installed CLI version and existing mapping examples before authoring. Place relocated chat mapping definitions alongside their components under `packages/ui/src/chat` using the existing `.figma.ts` convention; the main config already includes that subtree via `packages/ui/src/**/*.figma.ts` (verify the current config). Audit and replace stale assistant chat presentation mappings without creating duplicate node/React-label records. Add precise include globs for other approved feature-owner mappings in assistant/calendar/trello only where required, or an explicitly reviewed separate config; avoid unrelated app or duplicate files. Preserve existing mappings and inspect diffs for unintended replacements.

Existing root commands (verified from remote manifest):

```sh
pnpm figma:shadcn:parse
pnpm figma:shadcn:check
pnpm figma:shadcn:preview
```

For main config, verify syntax with installed CLI help, then use equivalent current commands:

```sh
pnpm exec figma connect parse --config figma.config.json --skip-update-check --exit-on-unreadable-files
pnpm exec figma connect publish --dry-run --config figma.config.json --skip-update-check --exit-on-unreadable-files
```

Propose symmetric root scripts for main config if useful. Never expose a Figma token in code, logs, plan, shell history or committed file. If permissions or token unavailable, mark validation/publication blocked, do not misrepresent mapping source as published. After user explicitly authorizes publish, use reviewed mappings from a source revision accessible to Dev Mode (coordinate separately authorized push/merge if needed). Publish pilot batch or other CLI-supported scoped config first, inspect representative React snippets in Figma Dev Mode, then remaining batches. Root shadcn publication script is `pnpm figma:shadcn:publish`; main equivalent is the CLI command without `--dry-run`, subject to authorization. No automatic unpublish. Record exact Figma node IDs, source commit, mapping labels, published counts and verification. Rollback: restore reviewed prior source mappings and republish only with authorization; don't delete unrelated records.

## Phase 6: verification, publication and handoff

Use actual workspace scripts, verify against root and scoped guidance. Targeted commands include:

```sh
pnpm --filter @shared/ui typecheck
pnpm --filter @shared/ui lint
pnpm --filter @shared/ui test
pnpm exec vitest run --project unit <affected-test-path>
pnpm test:storybook
pnpm storybook:build
pnpm check:exports
pnpm check:catalogs
pnpm check:architecture
pnpm check && pnpm test
pnpm build:studio
pnpm check:docs
pnpm check:links --no-external
```

Use owner-package equivalents, appropriate affected application builds and relevant Playwright checks (check current browser setup first; root instructions flag generic E2E as not working). Follow current Storybook CLI and installed skill guidance. For visual changes provide screenshots and direct story references, compare to Figma and live app in supported themes. Report tests not run and blockers; no claims without execution. If manual tests are required update `docs/testing/manual-testing.md` index and feature section and linked Notion task if authorized. Run catalog generation when necessary. For each task record exact command/result, reviewer evidence and affected files; use `node .agents/skills/create-plan/scripts/mark-task.mjs <plan-path> --id <id> --evidence '<actual evidence>'` after verification only. Do not commit unless asked.

Final coverage report: show two denominators independently: canonical in-scope eligible reusable masters/sets (not individual variants) and unique public source-owned visual declarations. Report correct live verified React mappings against the first; source dispositions and verified native counterparts against the second. Report code parity, local mapping validation and published coverage separately; also report supported variant coverage and reasons for exclusions/blocked mappings separately. Final acceptance is all eligible families implemented or verified unchanged, variants reviewed, no unapproved breaking changes, tests and Storybook passing, all eligible mappings parsed/validated and, after authorization, published and read back. Separate code-ready, mapping-ready and published/verified statuses. Stop if publication authorization withheld; do not call entire plan complete.

## Completion evidence and reporting

All tasks below are unchecked because no current checkout implementation or verification was executed while consolidating this document. The historical completion table above preserves previous work. An agent must first refresh the evidence and may close a task as verified unchanged rather than repeat it. Do not use the checklist helper to manufacture evidence; record actual revision, commands and exit status, relevant Figma node IDs and screenshot/story references, reviewer, approved decision, blocked checks and next action. Use the existing audit ledger for family-level records; the checklist below is the only active plan queue.

Suggested family status progression: `inventoried → approved/dispositioned → code verified → mapping validated → published/read back`. Separate design-only/reference, composed, and excluded records; document reason and owner. Keep tasks with blocked required checks open.

| Check | Consolidation status |
| --- | --- |
| Historical master and audit reviewed | Remote GitHub evidence reviewed |
| December 7 Figma structure / category mapping reads | Prior live evidence incorporated |
| Chat ownership | User-confirmed move; local exports and source unverified |
| Current selected checkout, CLI, builds, tests, visual regression | Not run; local checkout unavailable in this chat |
| Figma edits, mapping publication, git staging/commit/push/deploy | Not performed or authorized by this consolidation |

### 2026-12-07 execution baseline

- Selected checkout is `devhub-showcase` on `main` at `5cfa8f6532de65c9e20d56d117a791d250241da4`. Its initial working tree was clean and `main` matched local `origin/main`. Ran Node 26.13.1 and pnpm 12.26.0. No narrower UI or Storybook `AGENTS.md` was found. The December 5 queue is retained as historical evidence. The separate December 7 consolidation input is absent from the checkout. Skip Notion per the user's December 7 instruction.
- `pnpm --filter @shared/ui typecheck`, `pnpm check:catalogs --package @shared/ui` (one catalog, zero updates) and `pnpm check:exports` passed. `pnpm --filter @shared/ui test src/actions/button src/actions/studio-button src/feedback src/theme` passed, 6 files and 41 tests.
- Root Vitest project discovery failed before unit tests ran because duplicate Chat stories were indexed from both `packages/ui` and `packages/assistant`. Package-local Vitest supplied the baseline above. `pnpm check:links --no-external` failed on four existing moved-source links in the manual testing guide: Navbar, SiteHeader, HoverCard and Google Import.
- Phase 0 allocation on this checkout: source and Chat contract census, read-only Figma structure, and local/live mapping verification ran independently. The coordinator owns all writes to the plan and coverage ledger. Foundation and pilot writes stay serial. No worktrees, staging, commits, Figma edits or publication.

### 2026-12-07 reconciliation evidence

- **P0.2/P0.3 in progress.** The existing coverage audit records 387 masters/sets on active covered pages, 59 archived masters, their variant IDs, 291 property definitions, and 703 public plus 65 local-only source declarations. Scoped follow-up verified the other 96 property definitions, bringing live read-back to all 387 active UI, Sections and Pages masters. It also inventoried 877 standalone icon masters and verified that Colors is a reference page with zero local masters. The follow-up evidence is captured and still needs merging into the existing ledger. Archive history and the December 6 snapshot are retained. The eligible-master denominator, cross-package ownership and full family/instance review remain open.
- **P0.4 local repairs verified.** Updated both Code Connect globs to separate shadcn from custom templates across the current source tree. Corrected Button and StudioButton source headers and the Menubar and NavigationMenu public snippet imports. Independent strict CLI 2.1.1 parses passed with 145 custom and 24 shadcn templates, zero overlap, the same 169 target IDs, all 169 source paths present, and all 281 named references resolved. Native mapping publication state and authenticated dry-run remain separate. Existing live Button, StudioButton and CTABlock records still reference older paths. Legacy Button `1:85` remains a vendor reference while `118:856` owns the current Button API. Other shared implementation mappings retain their distinct master IDs pending review of both contracts.
- **Verification dependency restored.** Removed seven duplicated Assistant Chat story files after the installed Storybook indexer identified 24 colliding IDs and a source comparison found equivalent scenarios. The canonical UI files retain those IDs. Assistant runtime components and tests stay in place for existing consumers. Fixed four moved-source manual links and stale local Chat story links. The first Chromium run then passed 85 tests across 18 story files. Targeted UI units passed 54 tests in 13 files; profile-schema units passed 18 tests. Catalog generation and checks reported zero changes. Export, local-link, and Markdown checks passed.
- **P1.1 in progress.** The [palette pilot](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=153-644) confirms low contrast in three light palettes. White primary labels score 3.00–3.02:1 in Violet, Emerald and Slate. Muted text on their page backgrounds scores 4.41–4.44:1. Approved replacement values are still needed. The live typography bindings and all six level-1 shadow effects agree with the documented runtime contracts, including the Source Serif 4 stand-in for Georgia. The [SectionHeading master](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=117-332) has missing text or visibility refs on all 27 text layers across nine display variants. React already consumes the relevant props; the repair belongs in Figma after authorization under S1.1/S1.6.
- **S1.1 in progress.** Authorable config and the UI registry agree on all 48 types. Services master `262:6256` still resolves. The React renderer has six supported renderers and a separate `services-editorial` layout. New Services sections start with Cards; the schema defaults an omitted persisted renderer to List, which React supports. The live mapping covers the established renderer pilot, and its editorial counterpart and responsive behavior need separate acceptance.

- **P1.3/P1.4 in progress.** Compared targeted Figma renders with 21 Chromium theme/state cases. The new StudioButton regression reproduced a 24 px spinner where Figma `118:880` specifies 16 px. The latest local change sets the loader to 16 px. Rerun the Storybook regression and compare loading and idle geometry before closing the pilot. Figma's icon-only Button uses a visible nested icon and hidden Label, while its live snippet emits visible text and omits the icon. Mapping repair is pending representative instance and accessible-name verification.
- **P2.4 in progress.** Restored the existing Progress primitive's determinate state, accessible current value, and visual fill for custom maxima. The regression failed before the fix and passed afterward. The targeted UI suite passed 55 tests across 14 files. The restored Progress story passed in Chromium. Other Feedback components and mappings remain open.
- **Resume order.** Rerun the final StudioButton browser regression, merge the verified Figma follow-up into the existing audit ledger, and record results against the open tasks above. Local React and mapping work is saved. No Figma changes or mapping publication occurred.

## Execution checklist

- [x] **P0.1** Confirm selected checkout, base revision, scoped instructions and ticket status; reconcile both legacy plan queues and current evidence, record baseline checks.
- [~] **P0.2** Refresh existing audit ledger for canonical masters, properties, themes and mapped instances by UI category and auxiliary/section/page scope; retain historical IDs and distinguish active vs archived.
- [x] **P0.3** Resolve actual source, exports, stories, tests, dependencies and owner for each family; verify the relocated `packages/ui/src/chat` ownership and identify stale presentation references; classify gaps and exclusions.
- [x] **P0.4** Audit current `.figma.ts` mappings, configurations, scripts and publication status; check ledger consistency, review triage/design authorization and allocate nonoverlapping batches.
- [ ] **P1.1** Reconcile foundation tokens/typography and theme behavior, validate downstream consumers.
- [ ] **P1.2** Reconcile shadcn primitive masters and canonical export strategy; reject duplicates.
- [ ] **P1.3** Implement and verify Button/StudioButton pilot, including states, stories, tests and screenshots.
- [ ] **P1.4** Author/validate pilot mappings and independently review visual and snippet parity.
- [ ] **P1.5** Finish IconButton, toggle, scroll actions and CTABlock reconciliation and mapping preparation.
- [ ] **P2.1** Reconcile Cards and presentation; verify existing patterns, new catalog/metric gaps and prepare mappings.
- [ ] **P2.2** Reconcile Forms and fields including selector, validation and control state; prepare mappings.
- [ ] **P2.3** Reconcile Menus and overlays, including focus and dismissal; prepare mappings.
- [ ] **P2.4** Reconcile Feedback and status with accessibility; prepare mappings.
- [ ] **P2.5** Reconcile Layout and surfaces, validate responsive/theme behavior; prepare mappings.
- [ ] **P2.6** Review combined primitive changes, resolve ownership/manifest conflicts and run integration checks.
- [ ] **P3.1** Reconcile Display components and data/content variants; prepare mappings.
- [ ] **P3.2** Reconcile Navigation components and mobile/active/focus states; prepare mappings.
- [ ] **P4.1** Reconcile Planning components in actual owning packages; prepare mappings.
- [ ] **P4.2** Reconcile Social modules with shared primitives; prepare mappings.
- [ ] **P4.3** Reconcile Studio/editor reusable components and composition boundaries; prepare mappings.
- [ ] **P4.4** Reconcile Chat and companion presentation in `packages/ui/src/chat` (verify any remaining feature-owner exceptions), public exports, consumers, stories and tests; prepare mappings with updated source paths and imports.
- [ ] **S1.1** Refresh section registry/ownership, verify shared section foundations and preserve/revalidate Services pilot; reconcile historical section IDs and accepted proposals in the shared ledger.
- [ ] **S1.2** Verify and reconcile core collection sections (Services, Timeline, Gallery, FAQ and applicable registry families); validate code, variants and mapping drafts.
- [ ] **S1.3** Verify and reconcile identity, headings, editorial and media sections (original Plans 2/3); validate accepted designs, renderer behavior and mapping drafts.
- [ ] **S1.4** Verify and reconcile offers, contact, conversion and structured-content sections (original Plans 4/5); preserve prior proposals and validate accepted implementations and mappings.
- [ ] **S1.5** Verify and reconcile built-in portfolio sections (original Plan 6) and all remaining authorable/built-in families; validate ownership, public filters, states and mapping drafts.
- [ ] **S1.6** Close the section visual/native/renderer acceptance gate; verify current responsive/theme/locale coverage and applicable interaction playback or record blockers and approval decisions.
- [ ] **T1.1** Audit Pages/Templates and header/footer references for eligible reusable components, active linked instances and consumer ownership; preserve approved compositions, classify page-only frames and hand off missing product work.
- [ ] **T1.2** Verify representative current PageForge, portfolio and app consumers against updated UI/section dependencies; record visual/interaction regression evidence and outstanding ticket-level dependencies.
- [ ] **P5.1** Review all UI and section mapping sources, public imports, property translations and config include/exclude boundaries; verify relocated chat mappings are covered by the main config without stale or duplicate assistant presentation mappings.
- [ ] **P5.2** Run parser and dry-run for shadcn and custom mapping configs (and approved owner-package mappings); resolve all validation errors.
- [ ] **P6.1** Run affected tests, Storybook/visual accessibility checks, root quality gates and relevant app build/browser checks; record actual results.
- [ ] **P6.2** Update manual feature docs, catalogs and relevant task testing evidence; verify docs and exports.
- [ ] **P6.3** Independent final code and mapping review; deliver dual-denominator coverage report and request publication approval if not already granted.
- [ ] **P6.4** After explicit authorization, publish reviewed pilot mappings and verify live Figma Dev Mode snippets.
- [ ] **P6.5** After explicit authorization, publish remaining approved batches; read back canonical master/variant mappings, record final coverage and rollback notes.

## Completion evidence

| Task | Verified evidence |
| --- | --- |
| P0.1 | Checkout main at 5cfa8f65, clean at start, verified Node 26.13.1 and pnpm 12.26.0. Package typecheck, export check and UI catalog check passed. Targeted UI Vitest passed 41 tests in 6 files. Root story indexing and four broken links recorded in the baseline. Legacy queue preserved; Notion intentionally skipped per user. |
| P0.2 | Live read-only Figma refresh merged into the audit ledger (`liveRefresh2026_12_07`, all pages read, no edits). **Active masters: 387** (MyDevStudio UI 264 = 179 sets + 85 standalone; Sections 119 = 114 + 5; Pages 4), with 1,394 variants and 984 property definitions (571 + 411 + 2). Template Pages, App Pages and Template App Pages hold no masters; Colors and Cover are reference pages. **Archived: 59 masters** across five Archive pages (Section designs 16, Display 22, UI legacy 1, Chat 8, Sections before reconciliation 12; App specimens 0). **Icons: 877.** Against the December 6 ledger rows: UI 90 rows, 87 still live, 177 live masters not yet in the ledger; Sections 103 rows, 84 still live, 35 not yet in the ledger; 22 ledger IDs (3 UI, 19 Sections) no longer exist live and are listed under `versusDec6Ledger.*.ledgerOnly`. Source paths were also refreshed (134 rewritten, 26 in `pathRefresh.needsReview`). Still open: per-master themes and mapped-instance checks, and adding the 212 new live masters as ledger rows (P1.3). |
| P0.3 | New [family ledger](2026-12-07-figma-ui-family-ledger.json): 279 `packages/ui/src` families (248 visual, 31 excluded as runtime, helper or token code), each with source, stories, tests, Code Connect files, public export (own or group barrel), shared-package dependencies and owner `packages/ui`. Visual gaps: 91 without a story, 201 without a test, 125 without Code Connect (mostly core 24, chat 15, pageforge 13, display 12, layout 12); 3 families have no public export (customizers/component-customizer, customizers/mouse-circle, lib/motion). Dependencies are limited to auth, config, env, i18n, lib, runtime and utils. Chat is owned by `packages/ui/src/chat`; Assistant keeps runtime components and services; seven duplicate Assistant stories are removed. The 26 unresolved ledger paths are recorded under `pathRefresh.needsReview`. Gaps are inventory only, not yet triaged per family against Figma masters (P1.3). |
| P0.4 | Audited 169 local templates and 27 live queries. Applied and independently parsed the exclusive 145 custom/24 shadcn split. Same 169 unique native targets, zero overlap or missing paths, 281/281 named snippet imports resolve. Allocation, approval and remaining live/dry-run constraints recorded in reconciliation evidence. |
