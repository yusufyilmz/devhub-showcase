# UI v2 Storybook and Code Connect QA

[UIV2-007](https://app.notion.com/p/43131f7bdb568113a970cdae558743f1) · [Migration plan](../../.agents/plans/2026-12-10-ui-package-migration.md) · [Manual checklist](../testing/manual-testing.md#ui-v2-storybook-qa)

## Story structure

- Open [Welcome](http://localhost:6006/?path=/story/introduction--welcome) for the entry points and [Tokens & themes](http://localhost:6006/?path=/story/foundations--overview) for live specimens. The five groups follow the [Figma foundations](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1173-1040). Values come from the shared CSS. Use the [foundation register](ui-v2-foundations.md) for known gaps between Figma and the runtime.
- Colocate stories with the public component. Start with a useful standalone example and named variants. Add composition stories when the component accepts slots or participates in a larger layout. Keep story IDs stable. See [SectionHeading](http://localhost:6006/?path=/story/ui-v2-typography-sectionheading--responsive-compositions) for width groups with labeled specimens.
- The UI v2 component canvas provides a neutral frame and constrained width. Use `layout: "fullscreen"` for stories that need the full viewport. Keep `pageCanvas` and `sectionCanvas` for their existing page and section uses.
- Storybook loads the v1 foundation once. v2 consumes the same tokens, and the host adds the v2 motion stylesheet. Use the toolbar for brand, light/dark, density, radius, viewport, and motion. For independent inline examples, use the public v2 `ThemeScope`. Document-level controls also affect portals. A portal owned by an individual scope must receive that scope's attributes.
- Each category needs a stable visual fixture and isolated interaction cases. Use the existing Chromatic addon to record and approve the first comparison for each stable fixture. The mixed composition and responsive heading fixtures request 390px and 1440px captures. Keep fictional content and freeze clocks, randomness, and data. Avoid capturing transient steps as baseline states. Record the approved reference build and capture URLs in the handoff.

## Category Definition of Done

| Gate | Evidence to record |
| --- | --- |
| Source and design | Current source SHA, category ticket and canonical Figma masters. Inventory public exports, variants, states, slots, and current callers. Link Figma playback and screenshots, with unverified interactions identified. |
| Tokens | Review token deltas first. Link approved Figma variables and shared source, or record that the category requires no token changes. Compare a v1 consumer and v2 under the same settings. |
| Stories and visual QA | Colocated isolated and composed stories with realistic data. Check phone, tablet and desktop, all three densities, light/dark and an alternate brand. Exercise independent scopes and scoped portals where relevant. Include approved baseline or diff links and explain intentional visual changes. |
| Interaction and accessibility | Cover keyboard order, visible focus, activation, dismissal, disabled/loading and reduced motion where applicable. Add story play functions, focused tests and a manual checklist. Record exact commands and results. |
| Integration | Typecheck, affected tests and builds, catalog/exports/architecture checks where applicable. For new client hooks, dependencies or server consumers, verify server imports and hydration where relevant and record before/after build or bundle evidence. |
| Code Connect | Record exact exported component, source path, canonical node, property and nested-instance checks, local parse result, and Dev Mode result separately. Use the procedure below. |
| Migration | Record migrated callers, remaining v1 callers, blockers, and the rollback path. Link the reviewable implementation and update the ticket's **How to test**. |

## Code Connect migration

| Track | Configuration | Purpose |
| --- | --- | --- |
| v1 React | [figma.config.json](../../figma.config.json) | Existing component mappings and release path. |
| Foundation shadcn | [figma.shadcn.config.json](../../figma.shadcn.config.json) | Separate inventory of shadcn masters and templates. |
| v2 candidate | [figma.ui-v2.config.json](../../figma.ui-v2.config.json) | Local validation of mappings to migrated components. The `React v2` label identifies candidate output. |

1. Parse the relevant tracks and inventory file key + node ID, label, public import, and source path. A canonical master may have one active owner and one draft replacement. Duplicate masters within the candidate set, legacy presets and example instances are mapping defects.
2. Check exact enum keys, conditional booleans, text fields and linked instance slots against the master. Parse locally, then review representative snippets with visible and hidden options and nested actions. Compile or typecheck the public usage. Keep v1 source and active mappings through consumer verification.
3. At an approved cutover, switch the canonical mapping ownership in a coordinated publication. Retain the previous mapping in Git for rollback. Read Dev Mode back to confirm one canonical connection and working nested imports. Record the publication authorization and evidence separately from the local parse.

```sh
pnpm exec figma connect parse --config figma.config.json --skip-update-check --exit-on-unreadable-files
pnpm exec figma connect parse --config figma.shadcn.config.json --skip-update-check --exit-on-unreadable-files
pnpm exec figma connect parse --config figma.ui-v2.config.json --skip-update-check --exit-on-unreadable-files
```

[SectionHeading master](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=117-332) is the worked example. The local candidate renders the actual [v2 public export](../../packages/ui-v2/src/typography/section-heading/index.ts) and its [source component](../../packages/ui-v2/src/typography/section-heading/SectionHeading.tsx). The master exposes `level` and `type`. A supported viewport suffix selects responsive layout. Boolean flags control optional strings, the stat and the primary and secondary action slots. Linked actions use their connected templates. The v1 mapping is still the Dev Mode connection. Candidate publication and post-cutover Dev Mode verification are pending.

## UIV2-007 verification

Source baseline `67f5c572`. Node 26.13.1 and pnpm 12.26.0.

| Check | Result |
| --- | --- |
| `pnpm --filter storybook-app build-storybook --output-dir /tmp/mds-uiv2-storybook` | Passed. The static index has Welcome first and discovers all guide and QA entries. |
| `pnpm --filter storybook-app typecheck` and `pnpm --filter @shared/ui-v2 typecheck` | Passed. |
| `pnpm --filter storybook-app test` | Passed, including document theme restoration and independent preview attributes. |
| `pnpm --filter @shared/ui-v2 test` | The initial run passed. A rerun during concurrent work found a new boundary test rejecting existing v2 self-imports, including import strings emitted by Code Connect. |
| `pnpm --filter @shared/ui-v2 exec vitest run src/typography src/styles src/motion src/theme` | Passed all 25 tests. |
| `pnpm check:docs`, `pnpm check:links`, `pnpm check:catalogs`, `pnpm check:exports`, `pnpm check:architecture` and scoped Biome checks | Passed. |
| `pnpm verify:affected` | Stopped on the existing formatting error in `tools/cli/checks/resume.ts`. |
| `pnpm test:storybook apps/storybook-app/src/guide/ packages/ui-v2/src/typography/section-heading/SectionHeading.stories.tsx` | Browser runner denied a local socket. The existing Storybook workflow now runs this suite. Browser results and Chromatic baseline approval are pending. |
| Code Connect parse commands above | Passed. 252 v1, 24 shadcn, five v2 entries. Each v2 candidate has a unique canonical node. Four synthetic SectionHeading template cases covered responsive type, missing type, hidden props and connected/unconnected action slots. |

The manual checklist is in the repository. The Notion **How to test** update requires tool approval, which was unavailable in this session.

## Copyable category Work handoff

Open a new Work session with GPT-6.2 High and paste the filled template.

```text
Category and issue:
Current checkout, SHA, and dependency tickets:
Refreshed Figma master, variable, and reference links:
Token deltas and approval:
Figma playback/screenshots and unverified states:
Public API, variants, slots, source, and current consumers:
Implementation scope, excluded work, and rollback:
Isolated/composed stories, theme matrix, and visual baseline or diff links:
Keyboard/focus/loading/disabled/reduced-motion evidence:
Commands, outputs, build/client boundary or bundle evidence:
Mapping source/master IDs, enum/boolean/instance checks, and Dev Mode result:
Migrated consumers, remaining v1 use, publication status, and blockers:
How to test and PR or local review links:
```
