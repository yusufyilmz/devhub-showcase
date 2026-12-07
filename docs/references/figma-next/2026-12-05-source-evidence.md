# Source evidence for the templates and Create planning update

Inspected on 2026-12-05. This is a planning evidence ledger, not proof of implementation or approval. GitHub reads used the default branch at inspection; re-read before coding because other agents may continue working.

## Repository sources

| Source | Observed implication |
| --- | --- |
| [Root instructions](https://github.com/yusufyilmz/devhub-showcase/blob/main/AGENTS.md) | Shared UI/package boundaries, preserve unrelated work, current verification and manual-documentation rules |
| [Product model](https://github.com/yusufyilmz/devhub-showcase/blob/main/.agents/skills/mydevstudio-product-direction/references/product-model.md) | Title-only private creation, optional starting methods, site-scoped apps, explicit release snapshots, language/privacy distinctions |
| [V12 master plan](https://github.com/yusufyilmz/devhub-showcase/blob/5cfa8f6532de65c9e20d56d117a791d250241da4/.agents/plans/2026-12-05-figma-v12-pages-master-plan.md) | Original 64-screen scope; remote unchecked state cannot establish today's local completion |
| [Original inventory](https://github.com/yusufyilmz/devhub-showcase/blob/main/.agents/plans/2026-12-05-figma-v12-screen-inventory.json) | Stable P3/P4/P5 identities; 21 app entries. Search with `pnpm --silent lookup ledger "<query>"` or `jq` per [Figma ledgers](../../designs/figma-ledgers.md); do not read it whole |
| [Title form](https://github.com/yusufyilmz/devhub-showcase/blob/main/apps/my-dev-studio/views/pageforge/create-page-form.tsx) and [actions](https://github.com/yusufyilmz/devhub-showcase/blob/main/apps/my-dev-studio/app/studio/sites/actions.ts) | Title-only request identity and creation/error paths; new-site applyStarter currently requires handle |
| [Current template route](https://github.com/yusufyilmz/devhub-showcase/blob/main/apps/my-dev-studio/app/studio/sites/templates/page.tsx) | Calls `requirePageForgeBuilder()`; public sample-catalog access is proposed work and must not weaken authorized saved-template/private-draft access |
| [Template service](https://github.com/yusufyilmz/devhub-showcase/blob/main/packages/lib/src/services/pageforge/templates.ts) and [block starters](https://github.com/yusufyilmz/devhub-showcase/blob/main/packages/lib/src/services/pageforge/block-templates.ts) | 23 starter records, version/page/homepage selection, fresh IDs and omitted-page link handling; en/system instantiation defaults |
| [Draft repository](https://github.com/yusufyilmz/devhub-showcase/blob/main/packages/lib/src/repositories/pageforge/drafts.ts) | New-site template path validates handle; server/database reconciliation required before universal handle deferral |
| [Assistant](https://github.com/yusufyilmz/devhub-showcase/blob/main/apps/my-dev-studio/views/pageforge/assistant.tsx) | Existing proposal/review/apply/dismiss behavior and new-site handle UI |
| [Layout picker](https://github.com/yusufyilmz/devhub-showcase/blob/main/packages/ui/src/pageforge/layout-picker.tsx) | Four layouts; preserve confirmation for moving Aside content into Main |
| [Site app route](https://github.com/yusufyilmz/devhub-showcase/blob/main/apps/my-dev-studio/app/studio/sites/%5BsiteId%5D/apps/page.tsx) | Inspected installed-app list is a coming-soon placeholder; designed screens do not establish integration |
| [Template tests](https://github.com/yusufyilmz/devhub-showcase/blob/main/packages/lib/src/services/pageforge/templates.test.ts) | Existing test file for later targeted implementation work; tests were read, not run |

No local checkout was available. No dependency installation, pnpm verification, application tests, browser fixture tests, code changes, commits, branches, or PR creation occurred.

## Notion tickets

| Ticket | Observed scope and recorded state |
| --- | --- |
| [PFG-011 Apply versioned site/page/section templates](https://app.notion.com/p/42831f7bdb568116a151ddb00b2bc5e0) | In review; requires independently editable drafts, preview without capacity use, atomic invalid/capacity rejection, and distinct Fieldnotes/Wild Grove/Mellow visual follow-up |
| [PFG-074 Template library](https://app.notion.com/p/42c31f7bdb5681e5bbdef4a284ef0d8e) | Not started in ticket; browse/eligibility/empty states and selected-site/version continuity |
| [PFG-068 Choose a template](https://app.notion.com/p/42c31f7bdb56812ea871d22a439e51a4) | Not started in ticket; selected/unavailable/save-failed states and independent private draft application |
| [PFG-066 Create page](https://app.notion.com/p/42c31f7bdb568138941df8b88ea6b688) | Not started in ticket; title-only action, new/existing site, duplicate submit, exact saved draft and sign-in return |
| [PFG-067 Use an app](https://app.notion.com/p/42c31f7bdb5681479616e69fda8a1ce4) | Not started in ticket; reuse selected-site app catalog, preserve title/context and back navigation |

These pages were last edited on December 4 in their retrieved metadata and were marked unverified by Notion. Their screen statuses lag the observed Figma board creation. Preserve actual existing work; do not rewrite statuses from this planning inspection. Older tests reported in a ticket are historical evidence, not tests run in this turn.

## Figma inspection

File: [mydevstudio](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio). The verified file key is `KAr3jKpPrQdfRX4tJ2lR1O`; the node links below identify the inspected originals.

- [Current pages](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=103-314): original P3 creation frames, P4 template library, and all 21 P5 desktop/mobile pairs were present. The supplemental inventory retains the observed IDs.
- [Create original](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=433-4505): screenshot shows a title form and three optional starting-method cards. The top strip is a header annotation; future finished screens should use the existing real shell/instance.
- [Template chooser original](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=433-4809) and [template library original](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=436-5310): screenshots show six text-based cards and Preview/Use actions, without representative visual thumbnails. The redesign brief addresses this gap.
- [Fitness GPT Work reference](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=444-4798) and [Fitness state storyboard](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=469-11713) were present in inventory. Their approval state was not re-established here.
- The returned top-level page list contained Cover, header and footer, pages, Components, Typography, Colors, Primitives, Icons, MyDevStudio UI, Sections, and Trash. It had no Templates page at inspection.

No Figma nodes were created, renamed, moved, deleted, rebound, or otherwise edited. Three original screenshots were inspected; this was not a full visual or token audit of every board.

## Browser and external reference

- The [live MyDevStudio homepage](https://mydevstudio.vercel.app/) was opened and visually inspected. It supplies the existing brand and composition reference, including its private-draft positioning and example directions. No signed-in creation journey was tested.
- The [Once UI reference](https://once-ui.com/dashboard/stack?surfaces=agency&name=my-studio) was inspected in a public browser session through Idea, Surfaces, Services, Brand and Launch. Useful observed patterns: visual intents, optional suggestion input, editable recommendations, optional services, and final composition summary. Brand generation itself required an account and was skipped; no account or payment action occurred.

The shortened MyDevStudio flow, proposed template families, prioritization and acceptance cases are our recommendations. They are not claims about measured retention, conversion, implementation status, or user approval.
