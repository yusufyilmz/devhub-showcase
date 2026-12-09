# Execution modes: plan, review, organize, polish, design

This file owns scope, permissions, rollback safety, coverage and reporting. It takes precedence over older workflow examples within this skill. Repository rules and the user's explicit scope still govern. Use the smallest workflow that achieves the goal; do not downgrade a substantial change merely to avoid required safeguards.

## Mode selection

| Request | Mode | Expected behavior |
| --- | --- | --- |
| Categorize Mezatonline pages and create Figma review/design tasks. | plan | Inspect sources and native inventory; write the requested plan/tasks without editing Figma or migrating code. |
| Review this component; is anything wrong? | review | Inspect, classify, report; do not edit. |
| Move Project Card to Cards and fix the Cover links. | organize | Relocate the original master and verify the same keys, properties, consumers and navigation. |
| Review this and improve the styles if useful. | polish | Inspect first; edit only demonstrated issues. A no-change result is valid. |
| Make this button's disabled state clearer. | polish | Check affected variants and consuming specimens; no full-page redesign. |
| Create a board template or a new reusable component. | design | One native representative composition or component, then required variants. |
| Replace an approved layout with a substantially different concept. | design | Create a separate proposal; do not replace the approved baseline without approval. |
| Reconcile the complete native section library. | design or polish per family | Inventory first; process only the explicitly authorized families. |
| Review changes in the running Storybook. | Storybook workflow | Use installed upstream skills; native Figma edit not implied. |

If the user asks for analysis and implementation in one message, use polish or design as appropriate; no second confirmation is needed for routine, scoped fixes. A materially different concept, a global design-system change, a risky shared-master edit, or an unrecoverable mutation requires an explicit decision before promotion to approved work.

## Plan: inventory and executable tasks

Use [app design planning](app-design-planning.md). Record the product, route/view/section inventory, existing native node evidence, reusable dependencies and missing journey states. Write the requested documents and tasks with acceptance criteria and an explicit next execution mode. Treat "create tasks to design" as planning authorization; it does not authorize the queued Figma changes, migration, library publication or Code Connect publication.

If the user also explicitly authorizes design execution, continue with the relevant mode after planning. Mark a design Missing only after inspecting the relevant current file scope; use Not verified when access or coverage is incomplete. Keep source presence separate from design coverage and runtime validation. Do not mark the task's design or implementation complete because its plan exists.

## Review: read-only

For individual components, instances and variant sets, follow [component and variant review](component-review.md) for the comparison and findings format.

1. Inspect the requested nodes at actual visual size and relevant hierarchy; identify the live file, scope and approved references. Read current source only when needed for a behavior/parity claim. If access is limited, review the evidence available and mark missing evidence Not verified.
2. Check information hierarchy, spacing, alignment, typography, visual identity, surface depth, state clarity, accessibility, responsive fit and component reuse. Use the [rubric](../references/design-review-rubric.md); do not change nodes or create variants, documentation frames, new tokens or concepts.
3. Classify each group: **Keep unchanged** (sound), **Improve** (specific observed defect/opportunity), **Blocked** (missing evidence/access). Separate defects from optional taste. Cite node links and actual evidence; for each finding state impact and proposed smallest fix. Preserve successful designs.

Report a brief scope, prioritized findings, what should remain and any limitations. For general visual critique, scope source checks to claims about behavior or parity.

## Organize: preserve identity and visual behavior

1. Record the original page and destination, node IDs and component keys, bindings, variant/property IDs, overrides, master references and affected prototype endpoints. Split ownership by page or dependency and coordinate a single writer for a shared master or destination.
2. For a cross-page or substantial restructure, record a recoverable checkpoint. Immediately before moving, re-read touched nodes and destinations. If another editor changed the same scope, compare against the baseline and coordinate before proceeding. Move original nodes using a method that preserves IDs and keys. Preserve internal layout and approved artwork. Keep working copies separate from canonical masters.
3. Re-read moved nodes, representative existing instances, Cover links and affected prototype destinations. Compare renders and play affected journeys when available. Record cross-page playback gaps separately from saved link validity. If dependency preservation fails, stop propagation and recover only the affected scope when safe.

## Polish: bounded improvement

1. Complete the read-only review for the requested scope. Select only concrete in-scope improvements. Record a short keep/change list, baseline, and affected variants/consumers. Stop with Keep unchanged if improvements would be cosmetic churn.
2. Run the [baseline and dependency gate](#baseline-and-dependency-gate) before any visual mutation. Load the relevant Figma tool skills. Lock the approved composition: ordering, hierarchy, content, key focal moment, interactions and responsive structure. Use existing theme tokens and compatible shared components.
3. Refine one representative specimen or state first. Check surfaces, borders, radius, elevation, typography and interaction treatment only where relevant. Apply the smallest justified delta. No new layout exploration, new foundation palette, global token change, new variant matrix or source feature by default.
4. Capture matched after evidence; compare against the original and inspect component properties/bindings/instances. If the specimen is worse, do not propagate it. If the baseline can safely be recovered, reverse only your own scoped changes; otherwise stop, preserve both and report. Apply the passing change to the authorized related states only.
5. Recheck affected variants and representative consumers at their real sizes/themes. Give a short delta report. A good unchanged component is done, not an invitation to manufacture work.

For a large surface or substantial visual change, use the relevant parts of [premium finishing](premium-finishing-pass.md). Do not require a 1440 px screen or a handoff frame for a small standalone component.

## Design: full creation or explicitly requested redesign

Use [the full ten-step workflow](ten-step-figma-workflow.md). If a new composition is needed, compare two meaningful ideas, choose a direction, build one native representative specimen, run the premium finishing gate, then expand only the required variants and viewports. For approved existing work, isolate new concepts instead of replacing it. For shared-library work, follow the official library skill and preserve existing component keys and consumer links. Document new APIs only when appropriate.

## Baseline and dependency gate

**Before any visible edit:** inspect the exact nodes and scope, capture an actual rendered baseline (matching content, theme, state and size), and record the affected IDs and keep/change decisions. For small, isolated fixes, record the exact original values or otherwise retain a scoped reversible edit path. A screenshot is comparison evidence, not an editable backup.

**Before substantial edits** (multiple masters/groups, composition changes, shared property APIs, destructive changes, token changes, or a broad consumer impact), confirm a recoverable checkpoint. Prefer a named Figma version that the available tools can actually create and verify, or an isolated draft/duplicate with independent masters and relevant dependencies. A duplicated instance still bound to the same edited master is not a recoverable baseline. Do not claim a saved version or branch without evidence. If versioning is unavailable, create an isolated proposal only if it can be safely verified; otherwise return a read-only plan. Never restore an entire collaborative file, delete originals, or publish a library without explicit approval.

Figma Design version history is file-level. Open the relevant page within a saved version or inspect an isolated duplicate. Recover individual content only after checking impact on master identity and references. Coordinate with concurrent editors and avoid whole-file restore as a routine repair. [Figma version history](https://help.figma.com/hc/en-us/articles/360038006754-View-a-file-s-version-history)

**Shared masters:** identify parent component sets, nested dependencies, relevant in-file instances, and any known published or remote consumers. Record affected approved areas. If a global edit could change areas outside scope, or consumers cannot be enumerated reliably, do not edit the shared master/global token in place. Use a scoped instance override, a separate local proposal, or ask for approval to change the shared dependency. Do not detach or swap existing instances as a shortcut. Keep upstream core/shadcn components and foundation tokens unchanged unless explicitly requested. Test representative approved consumers if a shared edit is authorized; mark unknown external consumers as unknown rather than asserting no impact.

**Pause and rejection:** stop writes immediately, record what already changed, retain the baseline and comparison, and wait for explicit user direction. No automatic version restore, further redesign, or propagation. A rejected polish proposal must not become the new baseline.

## Coverage and evidence

| Artifact | Visual coverage | Structural/runtime coverage |
| --- | --- | --- |
| Small control or standalone component | Actual authored sizes, modified and affected states; inspect Light and Dark and any theme explicitly requested for the component; stress text only when relevant | Existing variant and property IDs, bindings, nested instances and representative consuming contexts if affected |
| Composed menu, dialog, panel, card | Actual desktop/mobile container sizes, relevant compact/long content and states, themes | Auto Layout, visibility and overrides; keyboard/scroll behavior only if tested in React |
| Full page, section or editor flow | Representative actual desktop/tablet/mobile widths (1440/768/375 only when applicable), Light and Dark, the authored palette for a branded template, relevant locales and empty/error/loading states | Current fixtures, source/renderer variants, accessible behavior evidence when available |
| Foundation or shared master | Affected states, modes and representative consumers, not just the master itself | Dependency inventory, unchanged IDs/property behavior, binding and propagation checks |

Follow repository theme coverage requirements for code changes. If an alternate mode, runtime, font, tool, or source is unavailable, report it as Not verified; never fabricate verification or make unsupported changes. Use real screenshots and separate structural reads. Compare matched content, theme, state, crop and dimensions. Reinspect only affected specimens after a fix. Stop once the mode's acceptance gate is met.

## Compact report

```text
Mode / scope: ...
Baseline: node + screenshot / recoverable checkpoint if required
Decisions: Keep / Changed / Proposed / Blocked (specific reason and link)
Preserved: composition, foundations, IDs, props, approved consumers
Visual evidence: exact states, widths and modes inspected; matched before/after
Structure and downstream impact: actual checks, unknown consumers
Runtime / Storybook / Code Connect: only relevant actual evidence or Not verified
Remaining issues: ...
```

For review, omit mutation/checkpoint fields that do not apply. For full design, attach the compact ten-step evidence log. Never say a test or visual comparison passed unless it actually ran.
