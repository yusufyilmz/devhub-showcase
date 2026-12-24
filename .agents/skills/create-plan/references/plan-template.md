# Plan template

Copy the block into `.agents/plans/YYYY-MM-DD-short-slug.md`. Keep every heading. Under one that does not apply, write why. Replace every example with verified repository details.

````md
# <Feature> plan

**Goal:** One sentence describing the result a user can observe.

**Status:** Proposed. Nothing has been implemented or verified.

**Scope:** What is included, and what is explicitly left out.

**Starting point:** Branch, commit, uncommitted work that matters, and the owning app and packages.

## Codebase findings

Everything the executor would otherwise have to look up. Paths are relative to the repository root.

### Files read

| File and lines         | What it does and what matters here                      | Used by    |
| ---------------------- | ------------------------------------------------------- | ---------- |
| `<path>:<start>-<end>` | Behavior, constraints and surprises, not only its topic | P1.1, P1.2 |

### Contracts and excerpts

Exact signatures, types, schema fields, SQL policies and short code excerpts the steps depend on, each labelled with `path:line`.

### Patterns to follow

The nearest existing implementation and test, with the lines to copy: imports, mocks, fixtures and naming.

### Callers and side effects

Every importer, export, catalog, story, doc or generated file the change touches, with the search that found them.

### Rules that apply

The specific repository rules and skill or library guidance for this change, stated here with a link to the source.

### Commands already run

| Command                        | Observed result                   |
| ------------------------------ | --------------------------------- |
| `<baseline test or typecheck>` | Pass count, failure or key output |

### Ruled out and unknown

Approaches and places already checked and rejected, with the reason. List anything unconfirmed as **Unknown** with the quickest way to settle it.

### Checksums

Output of `shasum <path>...` for every file listed above.

```text
<sha1>  <path>
```

## Design

Request flow, ownership, storage, validation and where the code goes. Note trade-offs and open decisions.

## Steps

### Step 1: <Contract and tests>

**Paths:** Exact files to add or change, with line ranges for existing files.

**Uses and provides:** Names and signatures taken from the findings or earlier steps, and those later steps rely on.

**Work:**

1. Add `<test name>` to `<test file>`, asserting the result and one failure case.
2. Run `<command>`. Expected: `<failure message>`.
3. Change `<symbol>` in `<path>`: new signature, behavior, error handling and callers to update.
4. Run `<command>`. Expected: `<pass output>`.
5. Run `<typecheck and lint commands>`.

**Accept when:** Named tests pass and the described behavior is visible.

### Step 2: <Integration>

**Paths:**, **Uses and provides:**, **Work:** and **Accept when:** as in step 1. Name the entry point that calls the new code, the owner isolation and older saved data cases, and the route, browser or manual check that proves the behavior.

## Verification

| Check                                | Command or procedure                      | Result  |
| ------------------------------------ | ----------------------------------------- | ------- |
| Targeted tests                       | `<test command> <test-file>`              | Not run |
| Static, security and affected checks | `<verify command>`                        | Not run |
| Browser flow, when affected          | `<browser test command>`                  | Not run |
| Manual check, for features           | `<manual testing guide section or steps>` | Not run |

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
````
