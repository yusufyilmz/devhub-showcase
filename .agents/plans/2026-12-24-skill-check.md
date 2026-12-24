# One check for everything agents read

## Design

`pnpm check:skills [--affected --base <ref>] [--external] [--audit] [--strict] [--fix] [--json]`

- **Why.** One command replaces five `*:skills` scripts and covers every document an agent reads.
- **Scope.** `.agents/skills`, the rest of `.agents/` except `plans/`, `docs/`, every `AGENTS.md`, `CLAUDE.md` and `README.md`, and the root `DESIGN.md`, `CONTRIBUTING.md` and `SECURITY.md`.
- **All documents.** Biome format, markdownlint and local links. External links only with `--external`.
- **Instruction files** (`AGENTS.md`, `CLAUDE.md`, `.agents/`). Also placeholders, missing helper paths and retired packages.
- **Commands.** `pnpm --filter` must name a workspace package that can run the script, outside `docs/evidence/`.
- **Skills.** The existing frontmatter, duplicate, folder and size rules.
- **Missing tool.** A project without Biome or markdownlint gets a notice that the check was skipped.

## Approaches

- **Extend `check skills` (chosen).** Reuses Biome, markdownlint and the link checker. No new dependency.
- **Add Prettier and Lychee.** Duplicates the tools above.

## Execution checklist

- [x] **P1.1** Failing tests for document scope, rules, format, lint, external links and `--fix`
- [x] **P1.2** `agents/skills/docs.ts` and `agents/skills/markdown-tools.ts`, wired into `check-skills.ts`
- [x] **P1.3** Scripts, Turbo tasks, docs and changeset
- [x] **P1.4** Repository passes `pnpm check:skills`

## Completion evidence

| ID | Evidence |
| --- | --- |
| P1.1 | docs.test.ts: 11 of 12 cases failed before the implementation |
| P1.2 | agents and checks tests: 280 passed, 1 failure present before this work; devtools tsc exit 0 |
| P1.3 | check:docs, check:links, check:agents and test:agent-authoring passed |
| P1.4 | check:skills: 20 skills, 145 documents, 0 errors, 0 warnings |
