# Design skills plan

**Goal:** Two skills, `design-review` for work in Figma and `design-implementation` for work from Figma into the repository, so that generated components keep their tokens, effects, shadows and borders.

**Status:** Both skills are written and the three old skills are removed. The trigger check and the real component trial are open.

**Scope:** The design skills in `.agents/skills` of this repository and the routes that point to them. Out of scope: the rules in `DESIGN.md`, component code, Figma content, Code Connect publication and the Mezatonline repository.

**Starting point:** `main` with uncommitted work. Sources:

| Source | State | What it offers |
| --- | --- | --- |
| `.agents/skills/design-director` | Committed, about 400 lines | Short modes, release comparison, design and code comparison, variable migration |
| `.agents/skills/mydevstudio-design-director` | Restored, about 900 lines | Ten steps, component review, finishing pass, section pilot, task template |
| `.agents/skills/mydevstudio-figma-review` | Restored, about 180 lines | Reuse before new, library layout, visual quality gate, review receipt |
| `docs/designs/ui-token-effect-audit.md` | Restored, untracked | Ordered audit steps and the table of allowed scopes. Its rules now live in `DESIGN.md` |

The Mezatonline repository has its own, different copy of `design-director`. The reported missing tokens and effects in components generated there have not been reproduced for this plan.

## Design

### Why components lose styling

This is inferred from reading the skills. None of them requires a list of every visual value before coding, or a value by value check afterwards. A screenshot that looks close passes. Both new skills therefore share one **property sheet**, and implementation is not done while any row is unchecked.

### The split

| Aspect | `design-review` | `design-implementation` |
| --- | --- | --- |
| Where the work happens | Figma | The repository, reading from Figma |
| Triggers | Review, audit, organize, polish or create in Figma | Build from Figma, compare code with design, sync a release, Code Connect |
| Writes to | Figma. A review also applies the fixes, without asking again | The repository. Never edits Figma |
| Result | Keep, Improve or Blocked per component, plus the property sheet | Component, stories, filled property sheet, Code Connect status |

A request for both runs review first. Its property sheet is the input to implementation.

### What a review may change

Asking for a review is permission to fix what it finds, in both skills, within the reviewed target. "Review only" means report and change nothing. Save a baseline before editing and report each change with before and after.

One question is still asked before deleting anything, publishing a library or Code Connect mapping, or changing a shared token or a master used outside the reviewed target. The rest of the fixes continue meanwhile.

### What is kept from the old skills

| Old part | Where it goes |
| --- | --- |
| `execution-modes` | `design-review/SKILL.md`: modes, baseline and what may change. The read-only review rule is replaced by the rule above |
| `start` | `design-review/SKILL.md`: how to resume a batch |
| `app-design-planning` with its task template | `workflows/plan-work.md` |
| `component-review` | `workflows/component-review.md` |
| `ten-step-figma-workflow`, all ten steps, with imagery and camera movement optional | `workflows/create-component.md` |
| `premium-finishing-pass` | `workflows/finishing-pass.md` |
| `page-art-direction` | `workflows/page-art-direction.md` |
| `figma-section-pilot` and `section-reconciliation` | `workflows/sections.md` |
| Scoring checklist | `references/visual-quality.md` |
| Figma building rules | `references/figma-craft.md` |
| Figma library map | Dropped at the owner's request. Targets are found in the live file |
| The seven review rules of `mydevstudio-figma-review` and its receipt | `references/library-organization.md`, `references/visual-quality.md` and `references/review-receipt.md`. The Notion update stays, without old ticket links |
| `design-quality-loop` | Dropped. `SKILL.md` does this job |

### The property sheet

One row for each layer, variant and state:

| Group     | Rows                                                           |
| --------- | -------------------------------------------------------------- |
| Colour    | Fills, text, icons, gradients, opacity, with variable names    |
| Borders   | Width per side, colour, radius per corner, focus ring          |
| Effects   | Full shadow stack, inner shadow, blur, glow, masks             |
| Type      | Family, size, weight, line height, letter spacing              |
| Layout    | Padding, gaps, sizing, clipping, responsive behaviour          |
| Behaviour | Hover, focus, pressed, disabled, loading, empty, error, motion |

Columns: Figma value, Figma variable, repository token or recipe, rendered value, result (Match, Differs, Missing token, Not checked).

The sheet lists what to check. The rules for judging each value stay in `DESIGN.md` and are linked, not copied.

### Implementation flow

1. Pin the file, node IDs and variants.
2. Fill the Figma columns, using `figma:figma-design-to-code`, variable definitions and `public-packages/ui/tools/figma-design-library.mjs --effects`.
3. Map each value to a token or recipe. A value with no token is reported, not hard coded.
4. Reuse check with `component-docs`, then build. Stories for every state with `write-stories`.
5. Read computed styles in the browser for each state and fill the rendered column. Check light, dark, one other theme, and the shadow, radius and density settings.
6. Check Code Connect. Add the mapping if missing, then parse and preview. Publish only with permission.
7. Report the rows that differ or were not checked.

### Files

```text
.agents/skills/design-review/
  SKILL.md
  references/property-sheet.md      shared by both skills
  references/visual-quality.md      with the visual quality gate
  references/figma-craft.md
  references/library-organization.md
  references/review-receipt.md
  references/evaluation.md
  workflows/plan-work.md
  workflows/component-review.md
  workflows/token-effect-audit.md   ordered audit and allowed scopes table
  workflows/page-art-direction.md
  workflows/create-component.md     the ten steps
  workflows/finishing-pass.md
  workflows/sections.md
  workflows/variable-migration.md
.agents/skills/design-implementation/
  SKILL.md
  workflows/build-from-figma.md
  workflows/compare-and-sync.md     release comparison and design against code
  workflows/code-connect.md
```

Each `SKILL.md` stays short and says when to open each file.

### Decisions

| Option | Trade-off |
| --- | --- |
| Two skills (chosen) | Clear triggers and write permissions. One shared file to keep in step |
| One skill with modes | Nothing shared to sync, but review and coding rules load together |
| Restore the old two | Least work, but stale paths, Notion history and overlap, and no value check |

Open, for the owner:

- Port to Mezatonline after the trial here (suggested), or make the skills user level now.
- Delete `design-director` and both `mydevstudio-*` skills once their content has moved (suggested), or keep them.

Left out on purpose: the library map, dated progress, old Notion ticket links and the quality loop page.

## Steps

### Step 1: Property sheet and audit

**Paths:** `.agents/skills/design-review/`

**Work:** Write the property sheet and the token and effect audit, linking the `DESIGN.md` sections.

**Accept when:** Each `DESIGN.md` audit section, from scope and reuse to the execution checklist, is linked from the audit.

### Step 2: Review skill

**Paths:** `.agents/skills/design-review/`

**Work:** Move the Figma side content from the three skills.

**Accept when:** `pnpm check:skills` passes and every mode has one owning file.

### Step 3: Implementation skill

**Paths:** `.agents/skills/design-implementation/`

**Work:** Write the flow above, reusing the release and comparison content from `design-director`.

**Accept when:** `pnpm check:skills` passes.

### Step 4: Trial

**Work:** Run both skills on one component with a shadow, a border and at least two states, chosen with the owner.

**Accept when:** The sheet has no unchecked rows and each difference is explained. Fix the skills for anything the trial missed.

### Step 5: Switch over

**Paths:** `.agents/rules.yaml`, `repo-cli.json`, `DESIGN.md`, `docs/testing/manual-testing.md`, `repo-ui`, `repo-sections`, `repo-product-direction`

**Work:** Point routes to the new names, move the evaluation scenarios, remove the three old skills and run `pnpm generate:agents-md`.

**Accept when:** No path to a removed skill remains and the checks below pass.

## Verification

| Check          | Command or procedure                                | Result                |
| -------------- | --------------------------------------------------- | --------------------- |
| Skills         | `pnpm check:skills`                                 | 0 errors on 18 skills |
| Docs and links | `pnpm check:docs` and `pnpm check:links`            | Both pass             |
| Agent guide    | `pnpm check:agents`                                 | Passes                |
| Triggers       | Try one request per mode and note which skill loads | Not run               |
| Real component | Step 4                                              | Not run               |

## Risk and rollback

Two skills can compete for the same request, so the trigger check covers both. The restored skills are uncommitted, so removing them needs a yes first. Committed changes revert with git. Figma writes, Code Connect publication and commits each need their own approval.

## Execution checklist

- [x] **P1.1** Write the property sheet.
- [x] **P1.2** Write the token and effect audit with the allowed scopes table.
- [x] **P2.1** Create `design-review` from the three skills.
- [x] **P3.1** Create `design-implementation`, including Code Connect.
- [ ] **P4.1** Trial both on one real component and fix what it misses.
- [x] **P5.1** Update routes and remove the old skills after approval.
- [ ] **P5.2** Run the verification table.

## Completion evidence

| Task | Verified evidence |
| --- | --- |
| P1.1 | design-review/references/property-sheet.md written; check:skills 0 errors |
| P1.2 | token-effect-audit.md links the DESIGN.md audit sections and has the scope table; anchors pass check:skills |
| P2.1 | design-review written from the three skills, without the library map; check:skills 0 errors |
| P3.1 | design-implementation written with build, compare and Code Connect workflows; check:skills 0 errors |
| P5.1 | Removed before the P4.1 trial at the owner's request. Routes repointed, evaluation cases moved, check:skills (18 skills), check:agents, check:docs and check:links passed |
