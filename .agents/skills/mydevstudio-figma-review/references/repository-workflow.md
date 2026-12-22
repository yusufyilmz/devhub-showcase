# Repository workflow and required design documents

Read the current files in the selected checkout. The paths below are discovery anchors from the supplied design documentation and the repository's main-branch guidance; file names and commands may change. Resolve links from the live index. Do not bundle copies of these documents into the skill or let stale copies override them. If a document is unavailable, state which and continue with the verifiable scope. Never claim access to local files from a remote-only read.

## Start every review

| Source | Read for |
| --- | --- |
| `AGENTS.md` and scoped `AGENTS.md` | Checkout, edit boundaries, ownership, conventions, skills, commands, approval and verification gates. |
| `DESIGN.md` | Mandatory visual contract: theme/token foundations, effects/motion, typography, spacing, elevation/depth, shapes, component contracts, product hierarchy, responsive/accessibility, Figma governance and visual acceptance. Read the relevant headings and prerequisites; do not load irrelevant sections. |
| `docs/README.md` | Live design navigation, category ownership, existing work, review order and linked references. |
| `.agents/skills/mydevstudio-design-director/SKILL.md` | Existing execution modes, design workflows, native construction and quality gates. Read its linked workflow for the task. This skill adds review craft and evidence rules, not a second design director. |
| `docs/designs/ui-token-effect-audit.md` | Mandatory per-family audit: reuse, scope, source baseline, token/geometry/effect bindings, elevation role table, motion, verification and batch report. Use this checklist even on sections and composed screens. |
| Owning Notion task and current plan | Scope, approval, dependencies, known gaps, acceptance criteria and status. Update existing records only within authorization. |

## Route detailed reads by task

| Need | Source |
| --- | --- |
| Find the family or section | `DESIGN.md`, current family register (`public-packages/ui/docs/figma/ui-migration-register.csv`), live Figma canonical index. Filter family records, not legacy snapshots or icon variants. |
| Reuse or merge | `@mystudio/ui` package at `public-packages/ui/`: current catalog (`public-packages/ui/CATALOG.md` or catalog named by the index), `public-packages/ui/package.json`, exact public subpath export, source, stories, tests and current consumers; inspect matching masters, nested instances and slots. |
| Tokens, effects, missing variables | `docs/designs/ui-foundation.md`, relevant `DESIGN.md` headings, `public-packages/ui/src/styles` exports and source, actual UI CSS/recipe and the live Figma variable collections. Use the foundation record's open gaps and known mode discrepancies; verify live values. |
| Handoff or earlier approval | `DESIGN.md`, owning plan and family record; reuse past evidence only when masters, dependencies and reviewed states still match. A previous sign-off or reset does not prove current readiness. |
| Browser and mapping QA | `public-packages/ui/docs/storybook.md`, `docs/testing/manual-testing.md`, `public-packages/ui/tools/design-library.md`, current Storybook fixtures and mapping config. Use the [Code Connect migration guide](../../../../public-packages/ui/docs/storybook.md#code-connect-migration) for implementation parity and mapping verification. |
| Sections and page flows | Section Builder Notion epic, current section plan, `DESIGN.md` section/page composition and product hierarchy, repository product-direction skill, page review queue and approved native examples. |
| Code styling or ownership | `docs/conventions.md`, `public-packages/ui/docs/styling.md` and relevant package/app instructions. |

Use the active plan table in `docs/designs/ui-token-effect-audit.md` to locate the six owning category plans (shared Design Library, Sections, Editors & Customizers, Chat & AI, Socials, Planning). Follow current names/paths, not a frozen date or branch. Use the page review queue after shared dependencies have a disposition. A specifically authorized family fix can proceed independently. Do not turn historical design proposals into new tasks.

## Discover efficiently

- Local: run `pwd`, `git rev-parse --show-toplevel`, `git branch --show-current`, `git rev-parse HEAD`, `git status --short`, and inspect staged/unstaged diffs before code changes. Read the nearest scoped instructions. Preserve unrelated work. If remote-only, pin a ref and say local status is unknown.
- Use the repository lookup skill and bounded queries when available. Examples from the current guides: `pnpm --silent lookup figma "118:856" --limit 1 --max-tokens 800`, `pnpm --silent lookup section '<record ID>' --max-tokens 800`, and `pnpm --silent lookup catalog "button" --package @mystudio/ui --limit 1 --max-tokens 1000`. Use symbol lookup for exact exports. Read matching rows/headings instead of dumping ledgers or whole catalogs. Verify live master identity, actual role, state and consumers.
- Compare Figma bindings with resolved runtime values rather than trusting matching names: preserve alias chains, WEB variable names, density-independent dimensions, scoped theme inheritance, published theme adapters, typography/radius scale and shadow/opacity multipliers. Keep generic theme definitions in `public-packages/ui/src/styles`; use active UI exports and existing Tailwind utilities. Add custom CSS only for documented unavoidable behavior.
- When general `DESIGN.md` recipes differ from the current audit or a specific approved owner decision, identify the conflict and scope. Use the explicitly approved targeted contract for that family; otherwise report the discrepancy and obtain a decision before global changes. Example: the shared audit's standalone elevation choices do not authorize elevating every nested card or changing all default inputs.

## Evidence and completion

- Follow the audit role table for shadows, all relevant independent appearance dimensions, and actual motion/interaction contract. Check contrast and focus against the resolved background, with effects both enabled and disabled. A matching variable name, screenshot, or configured animation is insufficient on its own.
- For prominent screens match Figma and browser content at the reference widths in `DESIGN.md`: 375×812, 768×1024 and 1440×900, plus 320px and 200% zoom where supported. Test light/dark, one alternate brand, Compact/Comfortable/Spacious, text/radius scale, independent shadow strength, effect intensity, keyboard, touch and reduced motion. Do not imply the complete cross-product was tested unless it was.
- For code changes, reproduce a discrepancy in a focused story/test; read the repository's Storybook workflow and applicable story authoring skills. Use real public imports, stable fictional fixtures, colocated isolated/composed states, and matching theme/width/content. Verify focus order, accessibility, disabled/loading/error/permission states, scope/portal inheritance and actual animation/playback where applicable.
- Select current commands from the owning plan, package manifests and `AGENTS.md`. Examples documented in the supplied audit: targeted `pnpm exec vitest run --project @mystudio/ui public-packages/ui/src/<folder>`, `pnpm exec tsc --noEmit -p .` from the package, `pnpm exec biome check <paths>`, `pnpm test:storybook <folder>`, `pnpm check:ui-effects`, `pnpm verify:affected`, relevant Storybook/app builds and browser tests. For docs run `pnpm check:links` and `pnpm check:docs`; for catalog changes regenerate via the owning sources and run `pnpm check:catalogs`. Verify exact command availability first; do not run broad or destructive commands merely because listed here. Report commands executed and outcomes, including unavailable checks and baseline failures.
- Follow `ui-storybook-qa.md` for current mapping config and parse/preview/check commands. Use the active `React` mapping label when confirmed by config. Test each public import, enum, boolean, text, slot, nested swap and generated snippet; icon glyphs are checked in their consuming components, not counted as separate mandatory mappings. Verify remote association, Storybook association and Dev Mode output separately; publication requires explicit authorization. A reported historical publication is not proof of today's output.
- Record evidence in the owning plan/family record and existing Notion task; keep approved design, native construction, token coverage, React parity, Storybook render/interaction, local mapping, remote association and Dev Mode status separate. Capture unverified combinations and a concrete next step. Do not update completion status based solely on a visual review.
