# AI guide to repository lookup

The [root instructions](../AGENTS.md) are generated. Edit [rules.yaml](/.agents/rules.yaml) for project rules or [repo-cli.json](../repo-cli.json) for daily commands. Run `pnpm generate:agents-md` to refresh the guide and `pnpm check:agents` to check it. See [agent instructions](../public-packages/devtools/README.md#agent-instructions) for all inputs.

Use lookup to select relevant context from catalogs, skills, documentation and design references before reading large files. It runs locally, does not call a model or use the network, and does not write indexes or change source files.

## Quick start

Use Node from `.nvmrc` (currently 26.13.1), pnpm from `package.json` (currently 12.30.1), and installed workspace dependencies. Run from the repository root:

```sh
pnpm --silent lookup "button" --package @mystudio/ui --limit 2
pnpm --silent lookup Button --package @mystudio/ui
pnpm --silent lookup "companion" --package @internal/assistant --limit 2
pnpm --silent lookup "workspace" --limit 2
pnpm --silent lookup "revision conflicts" --limit 2
pnpm --silent lookup "spacing" --limit 1 --max-tokens 1000
```

One JSON response includes counts for symbols, catalogs, capabilities, docs, skills, design and Figma. Each match lists its sources. Use the exact case of a public export to find all owners. Pass a result ID as the query for a complete record.

## Product scope

Use the [workspace map](skills/repo-architecture/references/workspace.md) to choose an owner. For implementation, use the [development decision map](skills/repo-development/references/host.md#decision-map) and the [Studio app workflow](skills/repo-development/workflows/studio.md). For design and Figma work, use [design review](skills/design-review/SKILL.md) for Figma or [design implementation](skills/design-implementation/SKILL.md) for code, with the [local design guide](../DESIGN.md).

## Keep context small and complete

1. Start with a few specific keywords and `--limit 1` or `--limit 2`. Text searches are case-insensitive lexical AND matches; every word must match. Use fewer words if there is no result.
2. Use `--package @mystudio/ui` or another exact owner when searching catalogs or symbols. Choose `--max-tokens` for the final stdout budget. Counts use `cl100k_base`; they estimate this encoding, not billed conversation tokens.
3. Inspect `status`, `hasMore` and `results`. A first page is not exhaustive. Continue the same query and filters with `--cursor '<cursor>'`; the limit and budget may change.
4. Retrieve an ID with `pnpm --silent lookup '<id>' --max-tokens 4000`. If a complete record exceeds the budget, use its `locator.id` and increase the budget. Never treat a budget error as evidence that a rule or export is absent.
5. Read mandatory project/skill instructions and the relevant source contracts before changing code. Catalog excerpts are discovery context; declared exports still need contract verification. Repeat the original query when source edits invalidate an ID or cursor.

`pnpm --silent` keeps stdout limited to JSON. Diagnostics go to stderr. The default page allows 14 matches and 4000 tokens.

Exit codes: 0 match (including multiple symbol owners), 1 command syntax error, 2 invalid argument/artifact/cursor, 3 no match, 4 insufficient budget. An extremely small budget can produce empty stdout with an explanation on stderr.

## Repository sources and optional bundles

This repository uses workspace `CATALOG.md` files, `.agents/skills`, root `docs/`, root `DESIGN.md`, and package export maps. A generated `.ai` folder is not a catalog or skill source. `.ai/manifest.json`, when a project actually ships one, supplies bundled symbols only.

Read [AGENTS.md](../AGENTS.md) for repository instructions, [full CLI usage](../public-packages/devtools/README.md#token-bounded-repository-lookup) for all options, and [lookup verification](../docs/testing/manual-testing.md#repository-lookup) for checks.

## Keep catalogs current

Run `pnpm generate:catalogs` for every workspace package, or add `--package @internal/assistant` for one package. Edit a package's `catalog.guide.md` for guidance. The CLI generates the export, script and dependency tables from current metadata and source declarations. `pnpm check:catalogs` validates all outputs without writing. App-specific bindings are colocated with pages/routes; the old home/reviews/portfolio/platform/chat feature folders are removed.

## Repository skill names

Use the `repo-` prefix for repository workflows and product rules. [repo-development](skills/repo-development/SKILL.md) covers Studio features and changes across packages. [repo-ui](skills/repo-ui/SKILL.md) covers shared UI and browser review. [repo-workflow](skills/repo-workflow/SKILL.md) covers setup, choosing checks and diagnosing build or CI failures. Keep the public name in sync with its folder and update [the routes](rules.yaml) before regenerating the root guide.

## UI skill hook

[require-ui-skill.sh](hooks/require-ui-skill.sh) runs in Claude Code and stops a UI edit until the matching skill is open. Each session and each subagent opens its own.

| File | Skill to open first |
| --- | --- |
| `page`, `layout`, `loading`, `error` or `not-found` under an app's `src/app` | `developing-page` |
| Other `.tsx`, `.css` and `styles.ts` files in the apps, `@mystudio/ui` and the PageForge editor and renderer | `repo-ui`, `using-mystudio-ui` or `design-implementation` |

Call the Skill tool or read the skill's `SKILL.md`, then repeat the edit. Tests and stories are not checked. The hook finds shell edits by pattern, so it can miss an unusual command or stop one that only mentions a UI file. It proves that a skill was opened, not that it was followed. Codex does not run it.

Run its tests with `node --test .agents/hooks/require-ui-skill.node-test.mjs`.

## Optional Claude Code verification hook

[filter-hook.mjs](hooks/verification/filter-hook.mjs) handles Claude Code’s `PreToolUse` event for supported foreground pnpm commands. The repository leaves this hook disabled by default.

[run-verification.sh](hooks/verification/run-verification.sh) saves the full output in a private temporary log, prints its path and preserves the command’s exit code. For long logs it prints selected diagnostics and the last 2,000 bytes. Pass `--full` to the hook or before the runner’s `--` to stream all output.

Run the [hook tests](hooks/verification/verification.node-test.mjs) from the repository root with `node --test .agents/hooks/verification/verification.node-test.mjs`.

## Optional user-installed skills

Use the [repository skill map](../AGENTS.md#skill-map) first. These skills come from each developer's own setup, so check that the host lists one before relying on it. Repository conventions and verification gates take precedence.

| Task | Skills |
| --- | --- |
| React and Next.js | `vercel-react-best-practices`, `vercel-composition-patterns`, `next-best-practices` |
| Design, accessibility and motion | `ui-ux-pro-max`, `frontend-design`, `web-design-guidelines`, `impeccable`, `animate` |
| Storybook and testing | `storybook`, `vitest`, `playwright-best-practices` |
| Database, toolchain and performance | `supabase-postgres-best-practices`, `turborepo`, `performance` |

## Create plans, skills and delegated agents

This repository ships three **self-contained** authoring skills, all in the canonical `.agents/skills` directory:

- [create-plan](skills/create-plan/SKILL.md) writes implementation plans in `.agents/plans`, ends with uniquely identified checklist tasks, and records evidence when verified tasks are checked off.
- [create-skill](skills/create-skill/SKILL.md) uses the existing `pnpm skills scaffold` command to author skills with `SKILL.md`, `references/`, `workflows/` and optional scripts.
- [create-subagent](skills/create-subagent/SKILL.md) generates scoped Claude Code subagents in `.agents/agents`, which `.claude/agents` links to, with read-only tools by default. This is a separate runtime format from skills.

Example commands:

```sh
pnpm skills scaffold my-skill --description "Use when ..."
node .agents/skills/create-plan/scripts/mark-task.mjs .agents/plans/example.md --id P1.1 --evidence "Verified with named passing check"
node --test .agents/skills/create-plan/scripts/mark-task.test.mjs
node --test .agents/skills/create-subagent/scripts/scaffold-agent.test.mjs
pnpm check:skills
```

### Check a skill change

`pnpm check:skills` checks skills and the other documents agents read: `.agents/` except plans, `docs/`, every `AGENTS.md`, `CLAUDE.md` and `README.md`, and the root `DESIGN.md`, `CONTRIBUTING.md` and `SECURITY.md`. Add `--affected` to check only what your changes can affect. Staged checks use the index and include skills that link to changed targets. Keep the two required editor links pointing at the canonical directory. The optional Cursor link is checked when present.

Add `--audit` for suggestions, `--json` for a report, `--strict` to fail on warnings and `--external` to request web links. Token estimates describe file sizes. They cannot establish runtime activation. Run `pnpm test:agent-authoring` after changing the authoring scripts.

Preview repairs with `pnpm fix:skills --dry-run` and review the proposed paths before `pnpm fix:skills`. It formats skill headers and Markdown and applies lint fixes. Correct invalid fields, links and instructions by hand. See [the command reference](../public-packages/devtools/README.md#skills-and-checks).

Read each SKILL.md for the full contract before invoking helpers. A script recording evidence is not equivalent to running tests. A skill being visible through `.claude/skills` does not guarantee a generated subagent works in a different agent runtime.

Process skills for day-to-day work live beside those authoring skills:

- using-superpowers, brainstorming, test-driven-development and verification-before-completion are not stored here. They come from each developer's user-level Superpowers skills. See [AGENTS.md](../AGENTS.md#process-skills).
- [repository-lookup](skills/repository-lookup/SKILL.md) searches with `pnpm lookup` under a small limit and budget, then reads only the source path in the result.
