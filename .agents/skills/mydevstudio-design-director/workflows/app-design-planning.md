# Plan a product app in the shared design system

Use `plan` mode to convert current code, native Figma inventory and product requirements into category work. For Mezatonline, first read [the marketplace profile](../references/mezatonline.md). Reuse the current DevHub process: dependency inventory, family decisions, scoped review, evidence and incremental handoff.

## 1. Capture the baseline

Record product, source repository/ref, intended app boundary, Figma file, relevant page IDs and existing task database/plan. Read the current schema and related tasks before creating records. Use the user's existing project and status vocabulary. Keep previous task status and evidence intact; create design follow-ups where prior tasks concern code.

Inspect route entries and owning views rather than inferring screens from directory names. Separate rendered pages, redirects, API endpoints, embedded sections, dialogs and role/state variants. Inspect current Figma pages and the relevant nested frames; search results or top-level names alone are not proof of absence. Record read scope and date/ref.

## 2. Build the category register

Group by user journey and ownership, not one ticket per URL. Use stable category IDs and include cross-cutting shell, shared UI and system states. Keep an existing page's different roles and sections together unless an independent workstream is useful.

| Field | Required content |
| --- | --- |
| Category / surface | Stable ID, page/section/dialog name, audience and task |
| Source | Current route, owning view/component, repository/ref and evidence |
| Code status | Present / Partial / Missing / Not verified; describe what was inspected |
| Figma status | Existing / Partial / Missing after scoped inspection / Not verified, with native links or search scope |
| Reuse | Public symbol, canonical master, section/composition, dependencies and adaptation |
| Action | Keep, review/polish, create native design from code, or design a confirmed gap |
| Handoff | Task link, owner role, dependencies, acceptance and evidence state |

Do not mark a page missing because its experience lives inside another route. Do not equate existing code with completed Figma work or a task in review with an accepted design. Record candidate gaps separately until requirements and inventory establish the need.

## 3. Decide reuse and ownership

Search the current UI catalog and suitable section families before adding a component. Compare native masters with public exports, props and consumers. Classify each dependency:

- **Reuse unchanged:** compatible approved master and source contract.
- **Compose/adapt:** existing primitives/sections with supported props or an app-owned wrapper.
- **Extend shared:** a concrete reusable capability with named consumers and a scoped dependency review.
- **App-specific:** domain behavior or presentation with no stable cross-product contract yet.

Do not clone an entire `packages/ui` or merge same-named packages blindly. Keep marketplace transaction state and access rules out of generic sections. A missing shared dependency blocks only the scope that needs it; continue independent categories.

## 4. Write executable tasks

Create one existing-page review task per coherent category. Include every observed route, embedded surface and important role/state in that category. If no native design exists, explicitly include building an editable baseline from the coded page before improving it. Existing native designs use review followed by authorized polish; isolate material redesign proposals.

Create new-design tasks only for confirmed product gaps. For uncertain gaps, create a discovery decision with a closure rule: reuse an existing surface, design the missing state/section, or record why it is out of MVP. Do not create speculative standalone pages where a dialog, embedded section or transactional message is sufficient.

Use this task contract:

```text
Objective / category / priority / MVP relationship:
Product and evidence: repository ref, routes/views, native nodes or Not verified
Existing work: related task links and what this task adds
Execution mode: review → polish, or design for a confirmed missing native surface
Skill: mydevstudio-design-director + applicable product profile
Scope: pages, roles, states, widths and locales
Reuse: candidate masters/exports/sections; confirm before mutation
Deliverables: editable frames, reuse register, prototype/annotations when useful
Acceptance: observable visual, native structure and product-truth criteria
Dependencies / owner role / open decisions:
How to test: actual node readback, renders and relevant prototype checks
Evidence: Not run until executed; separate Figma, source, runtime and publication
```

Where authorized, save these tasks and a master plan in Notion, with reciprocal links and an ordered category index. Deduplicate using current records. Do not fabricate node links, assignees, dates, completed checks or task IDs. A saved task is complete as planning work; its design remains open.

## 5. Sequence delivery

1. Confirm migration boundaries and source/destination visibility; resolve package collisions, toolchain, CI and app-specific integrations in the engineering task.
2. Confirm route/Figma inventory and accepted shared dependencies; record only the missing reuse capabilities that affect this app.
3. Review the primary discovery-to-transaction journey and create missing native designs from existing code. Continue independent category reviews in parallel with one editor per master.
4. Design confirmed missing MVP states and operator/support recovery paths. Keep optional expansion outside the launch gate.
5. Accept each usable category scope and hand it to implementation with native links, props, stories/fixtures and open integration checks. Validate the migrated app and affected existing consumers before release.

Design inventory can proceed while the migration decision is open. Do not delay all design work until the entire monorepo move or unrelated library reviews finish. Keep the implementation release dependent on its own migration and runtime gates.

## 6. Close with evidence

For an executed design category, inspect actual desktop and phone renders, relevant themes, localized stress copy, interaction states and editable construction. Recheck changed shared dependencies in a representative existing consumer. Record accepted scope, remaining blockers and the next task. Runtime bidding, payments, access control, delivery and accessibility behavior require separate implementation evidence.

For a planning-only request, report the saved plan/task links, source/Figma inventory limits, confirmed gaps, candidate decisions and first unblocked task. Do not report queued edits, migration or Figma creation as completed.
