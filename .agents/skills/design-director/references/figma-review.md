# MyDevStudio Figma review

## When to read

Use this workflow for a component, section or page audit, a library move, consolidation or a design handoff. For a single visual question, inspect the relevant state and answer it directly. For a published release comparison, start with the [version pair](../../../../DESIGN.md#figma-ui-handoff) before inspecting families.

## Inspect one family

Use the [native inspection workflow](../workflows/figma.md#inspect). Start at the selected instance or the visible control in the actual screen. Record the route, trigger and open state. Follow the instance to its main component, parent set, page and owning library. Record the selected and canonical links and key. Check the [family record](../../../../DESIGN.md#look-up-a-record) against the live identity. A detached copy, archived pointer or QA frame can help explain a discrepancy.

| Question | Evidence to collect |
| --- | --- |
| Which combinations exist? | List axes, defaults, supported combinations, text, booleans, swaps, slots and exposed nested properties. Compare one real override with its master. Distinguish variants inspected structurally from those rendered. |
| Does it look right? | Compare matched renders with an approved example and a real consumer. Use actual control sizes. Apply the [visual checks](visual-quality.md) at the relevant widths and follow the [coverage matrix](../../../../DESIGN.md#visual-verification-and-checks). |
| Does it inherit correctly? | [Capture the baseline](../../../../DESIGN.md#capture-the-baseline). Inspect hidden children. Count family-owned properties, inherited bindings, local overrides and intentional exceptions separately. Follow inherited defects back to the owner. Trace aliases to [resolved consumer values](../../../../DESIGN.md#compare-figma-bindings-with-the-active-theme), including units, per-edge spacing, mixed text runs and the active mode. Exercise a local theme beside an unaffected sibling. |
| Who owns the effect? | Trace [elevation](../../../../DESIGN.md#which-components-need-a-shadow) and the [whole effect stack](../../../../DESIGN.md#effects-in-figma) through wrapper, surface and media mask. Check alpha, order, clipping, zero strength and focus rings. Record intentional artwork offsets separately. |
| Can the user complete the task? | Follow the [interaction and motion checks](../../../../DESIGN.md#verify-interaction-and-motion) through the destination variant. Test disabled activation, focus return, interrupted requests, retry with preserved input and reduced motion where applicable. Record saved links, playback and exercised runtime behavior separately. |

For example, the hover fill may match Dark while bypassing a semantic alias. Inspect its binding in Light and under a different brand. Report the affected state even if the current pixels match. If a disabled button submits, establish whether a prototype link, the React handler or both still activate. Keep the confirmed defect visible while the other side is unverified.

For a missing value, check the owning collection, existing aliases, CSS role and consumers before proposing a new variable. Specify scope, modes, fallback, alias and web mapping. Change foundations only within authorized scope. For a library batch, inspect the shared dependency first, verify one representative family and consumer, then repeat the same scan for affected families.

## Protect shared work

In review mode describe unmet prerequisites without creating backups or test frames. Require explicit permission for core or shadcn changes, shared foundations, destructive work, paid AI, Make or image generation, comments and publication. Keep permissions specific to the requested batch.

- **Isolated fix.** Capture the original values and matched render. Keep an exact way to undo just that change.
- **Shared or substantial change.** Trace nested components, tokens, instance overrides, prototype endpoints and excluded consumers. Verify a recoverable version or an editable copy independent of the dependencies being changed. A screenshot records appearance. A linked instance inherits the same master edit and cannot restore it.
- **Uncertain impact.** If the change could reach excluded screens or unknown consumers, keep the shared original intact. Prefer a supported local override or an isolated proposal within scope. Without safe isolation, report the blocked dependency and continue independent work.
- **Concurrent work.** Coordinate one writer per shared owner, one tracker editor and sequential writes per file. Immediately before writing, reread the source, destination and relevant dependencies. Reconcile intervening edits first. On rejection or pause, stop all writes. Report completed changes and retain both versions. Wait for direction before rollback or resuming. Never restore an entire collaborative file without explicit authorization.

## Organize or consolidate

Move originals only after checking both source and destination. Use the [category layout](../../../../DESIGN.md#library-organization) and inspect neighbors, off-canvas content, labels and Cover navigation. Keep supplementary QA, simulations and outstanding findings visible. Hide prior evidence only when explicitly requested and after verifying the transfer.

For duplicates, run `node public-packages/ui/tools/audit-duplicate-components.cjs` to print the [read-only Figma script](../../../../public-packages/ui/tools/design-library.md). Execute the output in the intended connected file when available. Check for missing output, exclusions and truncation. Inspect returned IDs and scope. Similar names, sampled layers and local counts are leads. Remote usage remains unknown unless independently established.

1. Compare semantic purpose, consumer expectations and supported states. Keep distinct roles separate. Prefer an existing variant, slot, swap or composition before adding an axis.
2. For an authorized merge, map each old property, default, variant, nested override and reaction to its destination. Test a real customized consumer before expanding. Preserve master, variant and property IDs, keys and working links. A move across files needs evidence that references will survive.
3. Read back original and destination IDs, keys, bindings, overrides and reaction targets. Compare matched renders in context and play relevant journeys when available. Keep compatibility for unresolved consumers. Retirement or deletion requires explicit scope and verified migration.

## Report one result per family

Rank findings by impact. A **Blocker** prevents safe use or approval. A **Major** defect causes material drift with an available workaround. A **Minor** defect affects a localized detail. For each, include the node, state, expected and observed behavior, user impact, smallest fix, owner and exact recheck.

| Record | Include |
| --- | --- |
| Scope | Date, owner, mode, task, source revision, canonical key and links, consumers and exclusions. Count families by decision (reuse, revise, compose, create, retire, compatibility, reference or blocked). |
| Visual decision | **Keep** with a visible reason, **Improve** with a specific change or **Blocked** with a critical defect or missing proof. Only Keep clears visual acceptance for the inspected scope. Link the comparison and list rendered widths, themes, states and gaps. |
| Native integrity | Master identity, variant counts and coverage, overrides, bindings, geometry, canvas organization, compatibility map, effect and motion evidence. Report structural success separately if the visual result regressed. |
| Implementation | When in scope, give public import, actual props, source, story and exercised consumer. Keep runtime results separate from design approval. |
| Mapping | Follow [Code Connect QA](../../../../public-packages/ui/docs/storybook.md#code-connect-migration). Verify target eligibility, import and default plus non-default snippets. Record local inspection, parse, authenticated dry run, remote association, Storybook link and Dev Mode output independently. A green parse alone leaves live mapping unverified. |
| Next step | Scoped changes, unchanged decisions, assumptions, remaining gaps, next owner and recheck. For edits, include the [matched before and after counts](../../../../DESIGN.md#batch-report). |

For a category handoff include approved nodes, API and variant expectations, shared dependencies, token changes, required tests and gaps. Use **Not verified** for unavailable evidence and **N/A** with a reason for irrelevant checks. Leave open work open. Update the existing task, plan and family record only when authorized. Retain the original acceptance criteria, record actual check commands and outcomes and link larger evidence. Preserve history and generated counts. Keep publication separate.
