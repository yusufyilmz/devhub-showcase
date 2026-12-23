# Guide topic blocks plan

**Goal:** `AGENTS.md` is generated as one marked block per topic, and text outside the blocks is never changed.

**Status:** Implemented and verified locally. Not committed or released.

**Scope:** Phase 1 of the [design](2026-12-22-guide-topic-blocks-design.md): `AGENTS.md` only. `DESIGN.md` is left out.

**Starting point:** `public-packages/devtools/agents/` renders one chunk that ends with `<!-- END:generated-agents -->`. `checks/check-agents.ts` calls the same function.

## Design

- `agents/blocks.ts` finds marker lines outside code fences and merges generated blocks into the previous file. `DESIGN.md` can reuse it.
- `agents/templates/template.hbs` wraps each of the ten topics in markers.
- `agents/generate.ts` handles `skipTopics`, conversion of the old format and the rules note inside the first block.

## Review focus

- A marker typed slightly wrong (`-->>`) must stop the run, not duplicate the topic.
- Marker examples inside code fences are ordinary text.
- A file with CRLF line endings still has its blocks recognized.
- Removing a skipped block leaves no double blank lines.
- A removed rules file still stops the run after conversion.

## Steps

### Step 1: Blocks

**Paths:** `public-packages/devtools/agents/{cli.test.ts,blocks.ts,generate.ts,templates/template.hbs}`

**Work:** Write failing tests for the block rules and each review focus line, then implement.

**Accept when:** The devtools agents tests pass and the types check.

### Step 2: This repository and docs

**Paths:** `AGENTS.md`, `public-packages/devtools/README.md`, `docs/testing/manual-testing.md`, `.changeset/`

**Work:** Convert this guide, document the markers and `skipTopics`, add a changeset and dry run Mezatonline.

**Accept when:** `check:agents`, `check:docs` and `check:links` pass.

## Verification

| Check | Command or procedure | Result |
| --- | --- | --- |
| Targeted tests | `pnpm --filter @mystudio/devtools exec vitest run agents checks/check-agents` | 23 passed |
| Types | `pnpm --filter @mystudio/devtools typecheck` | Passed |
| Guide and docs | `pnpm check:agents`, `pnpm check:docs`, `pnpm check:links` | Passed |
| Mezatonline | Generator with `--root` and `--dry-run` | Passed, content unchanged |

## Risk and rollback

A wrong merge could drop hand-written text. Tests cover preserved text, and git restores the file.

## Execution checklist

- [x] **P1.1** Write the block tests and record the failures.
- [x] **P1.2** Implement blocks, template and generator until they pass.
- [x] **P2.1** Convert this guide, update docs, then run the verification table.

## Completion evidence

| Task | Verified evidence |
| --- | --- |
| P1.1 | 12 new block tests failed before the implementation |
| P1.2 | Agents tests 23 passed, devtools suite 530 passed, typecheck passed |
| P2.1 | Guide converted with identical content. check:agents, check:docs, check:links and check:skills passed. check:quick fails on a lint error in unchanged code. Mezatonline dry run clean |
