# DESIGN.md values plan

**Goal:** `pnpm generate:design-md` fills the color, spacing and corner values of `DESIGN.md` from the CSS, and `pnpm check:design` reports drift.

**Status:** Implemented and verified locally. Not committed or released.

**Scope:** The values step of phase 2 in the [design](2026-12-22-guide-topic-blocks-design.md). Typography and shared prose are left out.

**Starting point:** `DESIGN.md` values are hand-written and the Studio colors differ from the library. `interface-themes.test.ts` already resolves theme values with Tailwind and jsdom; its values matched Chromium for the themes used here.

## Design

- `shared/blocks.ts` moves from `agents/` and also reads YAML comment markers.
- `design/values.ts` resolves token values. `design/generate.ts` fills the header. `design/cli.ts` and `checks/check-design.ts` run it.
- `jsdom` and `@tailwindcss/node` are optional peers that the host installs.

## Steps

### Step 1: Command

**Paths:** `public-packages/devtools/{design,shared,checks,agents}`

**Work:** Failing fixture tests first, then the implementation.

**Accept when:** Devtools tests and typecheck pass.

### Step 2: This repository

**Paths:** `DESIGN.md`, `repo-cli.json`, `package.json`, docs and a changeset.

**Work:** Rename header names to code names, configure themes and generate.

**Accept when:** `check:design`, `check:docs` and `check:links` pass.

## Verification

| Check          | Command or procedure                                             | Result |
| -------------- | ---------------------------------------------------------------- | ------ |
| Targeted tests | `pnpm --filter @mystudio/devtools exec vitest run design agents` | Passed |
| Types          | `pnpm --filter @mystudio/devtools typecheck`                     | Passed |
| Guide and docs | `pnpm check:design`, `pnpm check:docs`, `pnpm check:links`       | Passed |

## Risk and rollback

Generation replaces only marked blocks. Git restores the hand-written values.

## Execution checklist

- [x] **P1.1** Write the command tests and record the failures.
- [x] **P1.2** Implement the command until they pass.
- [x] **P2.1** Convert `DESIGN.md`, document the command and run the checks.

## Completion evidence

| Task | Verified evidence |
| --- | --- |
| P1.1 | 8 command tests failed before the implementation |
| P1.2 | Devtools suite 539 passed, typecheck passed |
| P2.1 | DESIGN.md converted. check:design, check:docs, check:links and check:agents passed. check:lint fails on unchanged packages/trello code |
