# Design Director Token-Efficient Figma Audit Plan

**Goal:** `mydevstudio-design-director` can run a read-only batch audit of one Figma UI category and return compact, actionable violations with reusable evidence, using fewer tool calls and smaller responses than the current full-hierarchy review, without changing any Figma component.

**Status:** Proposed. No implementation or verification has run.

**Scope:**

- Add a `batch-audit` execution mode to the design-director skill.
- Add reusable Figma audit scripts (component integrity, variables, layouts, instances, changes) under the skill folder.
- Add incremental review evidence with dependency-aware invalidation.
- Separate structural audits, visual reviews and mutations in the routing contract.
- Load only task-relevant references.
- Pilot on one existing UI category, then compare tool-call counts, response sizes and results.
- Update the [Figma Design Review Plan](2026-12-08-figma-design-review-plan.md) to use the new workflow.

**Out of scope:**

- Redesigning any Figma component, variant, variable or layout.
- Expanding to the full library before the pilot comparison is approved.
- Commits, pushes, library publication, Code Connect mapping, React changes.
- Changing `create-plan` or the Figma MCP tools themselves.

**Repository context:**

- Skill: `.agents/skills/mydevstudio-design-director/` (SKILL.md 64 lines; `references/` 7 files; `workflows/` 7 files; `agents/openai.yaml`; no `scripts/` folder yet).
- Mutation and routing rules: `workflows/execution-modes.md` (baseline and dependency gate, coverage and evidence).
- Review plan: `.agents/plans/2026-12-08-figma-design-review-plan.md` (P1B.1–P1B.10). Its historical evidence moved to `.agents/plans/2026-12-08-figma-design-review-evidence.md`.
- Figma library map: `references/figma-library-map.md`.
- Working tree already has unrelated staged and unstaged changes (plans, `packages/ui/src/layout/background/*`, `docs/testing/manual-testing.md`). Do not touch or stage them.

## Architecture and boundaries

**Execution model.** Figma is reached only through MCP tools. Audit scripts are JavaScript files stored in the skill's `scripts/` folder. The agent reads a script, passes its body to `use_figma`, and receives a compact JSON summary. No shell execution against Figma is assumed.

**Mandatory prerequisites (unchanged).**

- Load `figma-use` before every `use_figma` call, including read-only audits.
- Call `create_session` with the file key before any file tool.
- Load `figma-design-to-code` only when reading design context for code.

**Mode separation.**

| Mode | Mutates Figma | Reads | Output |
| --- | --- | --- | --- |
| `batch-audit` (new) | No | Structure, variables, layout, instances, changes via scripts | Compact violation list and evidence record |
| `review` | No | Targeted nodes and screenshots | Visual findings, Keep / Improve / Blocked |
| `polish`, `organize`, `design` | Yes, after baseline gate | Targeted nodes | Changed or Proposed decisions |

An audit never proposes edits inside its own output. Violations route to `review` or `polish` in a separate step.

**Evidence record and invalidation.**

- One compact record per family: `family | file key | node IDs | audit version | script hashes | dependency fingerprint | result | date`.
- Dependency fingerprint = sorted list of component set keys, variable collection IDs and style IDs the family consumes, plus the content hash of the scripts that produced the result.
- A record is reused only when the fingerprint and audit version still match. Any change to a dependency invalidates the family and every family that instances it.
- Records live in a single file under `.agents/plans/` (path decided in P2.1), not in the skill folder.

**Reference loading.** The skill SKILL.md keeps the mode table and safeguards. Each mode names its own reference files. `batch-audit` loads only `execution-modes.md` (audit section), the audit script for the requested check, and the evidence record. Visual rubric and craftsmanship references load only for `review` or mutating modes.

**Safeguards preserved.** Baseline and dependency gate, no automatic aesthetic overhaul, no paid AI credits, no global restore, no publish without approval, accessibility checks in review mode.

## Evidence and prerequisites

- Read before editing: `AGENTS.md`, the full skill folder, `execution-modes.md`, `figma-craftsmanship.md`, `design-review-rubric.md`, `figma-library-map.md`, the review plan.
- Measure the current baseline on the pilot category before writing any script: number of `use_figma` calls, total response size (characters), wall time, and the violation list produced by a manual full-hierarchy review. Record these numbers in the evidence file.
- Unknown until P1: which UI category has the smallest stable footprint. Recommended pilot: **Feedback** (Progress, 13 masters, 48 nodes) from the review plan. Confirm with the user if another category is preferred.
- Unknown until P1: whether Figma's Plugin API exposes all checks needed (component property definitions, variable bindings per paint, auto-layout settings). Check via `figma-use` docs before scripting; a check that is not available is recorded as Not verified, not guessed.

## Implementation steps

### Step 1: Baseline and pilot choice

**Paths:** `.agents/plans/2026-12-08-design-director-audit-optimization-plan.md` (this file), evidence file created in P2.1.

**Procedure:**

1. Create a Figma session for the file key.
2. Run the existing manual review method on the pilot category and count calls and response sizes.
3. Record the violation list as the ground truth for comparison.

**Acceptance:** Baseline numbers and ground-truth violations recorded in the evidence file. No Figma mutation.

### Step 2: Evidence contract

**Paths:**

- `.agents/skills/mydevstudio-design-director/workflows/batch-audit.md` (new)
- `.agents/plans/2026-12-08-design-director-audit-evidence.md` (new, initially empty table)

**Procedure:**

1. Write the record format, fingerprint rules and invalidation rules.
2. Write a test scenario in `references/evaluation.md`: unchanged family reuses record; changed dependency invalidates it; changed script hash invalidates it.

**Acceptance:** Format and invalidation rules are written and reviewed; evaluation scenarios exist for reuse and invalidation.

### Step 3: Audit scripts

**Paths:** `.agents/skills/mydevstudio-design-director/scripts/audit-component-integrity.js`, `audit-variables.js`, `audit-layouts.js`, `audit-instances.js`, `audit-changes.js` (new).

**Procedure:**

1. For each script, write the expected output shape first: `{ checked, violations: [{ node, rule, expected, actual }], summary }`.
2. Each script returns only violations and counts, never full node trees.
3. Each script is read-only: no `setX`, no `create`, no `remove` calls.
4. Run each script on the pilot category; compare to the baseline ground truth.

**Acceptance:** Each script's output matches the baseline violation list on the pilot, with no false positives or misses unless documented. Response size is recorded.

### Step 4: Batch-audit mode and routing

**Paths:**

- `.agents/skills/mydevstudio-design-director/SKILL.md` (add mode row; keep under the current size)
- `.agents/skills/mydevstudio-design-director/workflows/execution-modes.md` (audit section)
- `.agents/skills/mydevstudio-design-director/agents/openai.yaml` (only if it lists modes)

**Procedure:**

1. Add `batch-audit` to the mode table with trigger wording ("audit", "batch check", "structural check").
2. State that audits never mutate and that violations route to `review` or `polish`.
3. Add the reference-loading rule per mode.

**Acceptance:** SKILL.md stays concise; routing text is unambiguous; no existing safeguard removed.

### Step 5: Pilot run with incremental reuse

**Paths:** Evidence file from Step 2.

**Procedure:**

1. Run batch audit on the pilot category from cold cache. Record calls and bytes.
2. Re-run without any change. Expect zero script calls for unchanged families (record reuse).
3. Make no Figma change; instead simulate a dependency change in the fingerprint and confirm invalidation.

**Acceptance:** Cold run matches ground truth; warm run reuses evidence; simulated invalidation triggers a re-audit.

### Step 6: Comparison report

**Paths:** Evidence file, new "Pilot comparison" section.

**Procedure:** Table of baseline vs batch audit: `use_figma` calls, response characters, time, violations found, false positives, misses.

**Acceptance:** Numbers recorded. Decision recorded: expand, adjust or stop. Expansion to the full library requires user approval.

### Step 7: Update the Design Review Plan

**Paths:** `.agents/plans/2026-12-08-figma-design-review-plan.md`

**Procedure:**

1. Add a "Batch audit" subsection to section 2 that runs before P1B.4 for each family.
2. Point evidence writes to the new audit evidence file, keeping the historical evidence file unchanged.
3. Keep the no-mutation rule for the review phase.

**Acceptance:** Plan describes the audit-first flow; no checklist item is marked complete without evidence.

### Step 7a: Token-efficiency trims (from review)

**Paths:** `.agents/skills/mydevstudio-design-director/SKILL.md`, `workflows/execution-modes.md`, `workflows/ten-step-figma-workflow.md`, `references/community-techniques.md`, `references/figma-library-map.md`, `references/figma-craftsmanship.md`, `README.md`.

**Procedure:**

1. Keep each safeguard in one place (execution-modes.md); link to it from SKILL.md.
2. Merge community lenses into the ten-step workflow; delete the duplicate imagery and camera text.
3. Split `figma-library-map.md` into a short index plus per-category files.
4. Keep only one audit-before-building section (craftsmanship or ten-step).
5. Trim README to setup only.
6. Target: SKILL.md under 4 KB; always-loaded set under 6 KB. Record before and after sizes.

**Acceptance:** Sizes recorded; no safeguard removed; all links resolve; skill checks run.

### Step 8: Validation

**Procedure:**

1. Run the repository skill checks when available (docs, local-link, skill checks) as described in SKILL.md.
2. Confirm every script is read-only by searching for mutating Plugin API calls.
3. Confirm no file outside the listed paths changed (`git status`).

**Acceptance:** Checks run and their actual output recorded. Anything not run is reported as not run.

## Verification matrix

| Check | Command or procedure | Required result | Actual evidence |
| --- | --- | --- | --- |
| Baseline captured | Manual review of pilot category, count calls and bytes | Numbers recorded | Pending |
| Scripts match ground truth | Run each script on pilot | Matches baseline, deviations documented | Pending |
| Scripts read-only | Grep scripts for mutating API calls | None found | Pending |
| Warm run reuses evidence | Second run, no changes | Zero re-audits for unchanged families | Pending |
| Invalidation works | Simulated dependency change | Family re-audited | Pending |
| Response size reduced | Compare bytes to baseline | Smaller than baseline | Pending |
| Skill checks | Repository docs, link and skill checks | Pass or reported not run | Pending |
| No Figma mutation | Compare node versions before and after | Unchanged | Pending |
| Scope | `git status` | Only listed paths changed | Pending |

## Risks

- Plugin API may not expose a needed check; mitigated by recording Not verified.
- Scripts may return too few details to act on; mitigated by including node ID and expected vs actual in every violation.
- Evidence can go stale silently; mitigated by fingerprint and script hash.
- The create-plan skill asks for commits after each task; this plan does not commit, per the user's instruction.

## Execution checklist

- [ ] **P1.1** Capture baseline on the pilot category: calls, bytes, time, ground-truth violations (no Figma mutation)
- [ ] **P2.1** Create the audit evidence file with record format, fingerprint and invalidation rules
- [ ] **P2.2** Add audit evaluation scenarios for reuse and invalidation to `references/evaluation.md`
- [ ] **P3.1** Write `audit-component-integrity.js` and match pilot ground truth
- [ ] **P3.2** Write `audit-variables.js` and match pilot ground truth
- [ ] **P3.3** Write `audit-layouts.js` and match pilot ground truth
- [ ] **P3.4** Write `audit-instances.js` and match pilot ground truth
- [ ] **P3.5** Write `audit-changes.js` and match pilot ground truth
- [ ] **P3.6** Confirm all scripts are read-only
- [ ] **P4.1** Add `batch-audit` mode, routing and reference-loading rules to SKILL.md and execution-modes.md
- [ ] **P5.1** Cold batch-audit run on the pilot; record calls, bytes and results
- [ ] **P5.2** Warm re-run shows evidence reuse with zero re-audits for unchanged families
- [ ] **P5.3** Simulated dependency change triggers invalidation
- [ ] **P6.1** Write pilot comparison table and expansion decision
- [ ] **P7.1** Update the Design Review Plan to use the audit-first workflow
- [ ] **P7.2** Apply token-efficiency trims (Step 7a) and record before/after sizes
- [ ] **P8.1** Run repository skill checks and report actual output
- [ ] **P8.2** Confirm `git status` shows only the listed paths and no commits or pushes
- [ ] **P9.1** User approval before expanding the audit to the full library
