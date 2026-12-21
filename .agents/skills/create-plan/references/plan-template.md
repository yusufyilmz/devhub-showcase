# Plan template

Copy the block into `.agents/plans/YYYY-MM-DD-short-slug.md`. Drop sections that do not apply, except the checklist. Replace every example with verified repository details.

```md
# <Feature> plan

**Goal:** One sentence describing the result a user can observe.

**Status:** Proposed. Nothing has been implemented or verified.

**Scope:** What is included, and what is explicitly left out.

**Starting point:** Branch or commit, owning app and packages, and the source, tests and tables already read. Mark anything you could not confirm as unknown.

## Design

Request flow, ownership, storage, validation and where the code goes. Note trade-offs and open decisions.

## Steps

### Step 1: <Contract and tests>

**Paths:** Exact files to add or change.

**Work:** The failing test to write, the smallest change that passes it and the checks to repeat.

**Accept when:** Named tests pass and the described behavior is visible.

## Verification

| Check | Command or procedure | Result |
| --- | --- | --- |
| Targeted tests | `pnpm exec vitest run --project <workspace-name> <test-file>` | Not run |
| Static, security and affected checks | `pnpm verify` | Not run |
| Browser flow, when affected | `pnpm test:e2e:devstudio` | Not run |
| Manual guide, for features | The feature's section in `docs/testing/manual-testing.md` | Not run |

## Risk and rollback

User and data risks, how to undo the change, and steps that need explicit approval such as migrations, production changes or merging.

## Execution checklist

- [ ] **P1.1** Write the failing test for <behavior> and record the failure.
- [ ] **P1.2** Make the smallest change that passes it.
- [ ] **P2.1** Cover errors, permissions and older saved data.
- [ ] **P3.1** Update the docs and manual guide, then run the verification table.

## Completion evidence

| Task | Verified evidence |
| ---- | ----------------- |
```
