# Audit and migrate Figma variables

Use the [native inspection prerequisites](../references/figma-craft.md#inspect) for a variable, collection or theme audit. For a release, [pin both versions](../../design-implementation/workflows/compare-and-sync.md#published-releases) first. A variable change can affect consumers even when the master comparison is empty. A review may rebind within the reviewed target. Ask before deletion, publication or a change to variables used outside it. Code changes belong to design-implementation.

## Trace dependencies

1. Group candidates by role, type, scope and resolved values across modes. Flag matching names or values for investigation. Mark a variable **possibly unused** only after checking incoming dependencies. Confirm the file, branch, collections and excluded surfaces. Use the [variable lookup](../../../../public-packages/devtools/mystudio/design-library/design-library.md#look-up-one-variable-or-frame) to record source and proposed target IDs, library keys, type, scopes, WEB syntax, publication status and values by mode. Record hidden helpers too.
2. Follow aliases across collections in every mode, then trace incoming references back to their consumers. Flag missing targets and cycles. Inspect paint, text and effect styles, fills, strokes, gradient stops, effects, text ranges, nested instances, hidden children, overrides and prototype actions, including conditions and destinations that set modes.
3. Count direct bindings and indirect dependencies separately. Distinguish properties owned by a family from inherited instance properties, local overrides and intentional exceptions. Count active, QA, archived and external consumers separately. Include all four for deletion. Inspect compositions even on pages with no local masters.
4. Search [shared tokens](../../../../public-packages/ui/src/styles/tokens/index.css), exported theme options, CSS fallbacks and consumers for each WEB name, including computed names. Record pages inspected, exclusions, truncation and unavailable library consumers. Label incomplete coverage **Not verified**. A published key can still have external consumers when local usage is zero.

## Choose a disposition

| Evidence | Decision |
| --- | --- |
| Roles can vary independently | Keep distinct. Royal Indigo uses a different focus ring and primary color. |
| Public names serve different purposes but share a primitive | Preserve their IDs and alias the primitive where the contract permits. |
| Meaning, type, scope and mode behavior agree | Propose a source-to-target mapping with the affected consumers and rollback path. |
| Unsupported mode, uncertain ownership or unknown external use | Retain compatibility and record what would resolve the uncertainty. |

Check [theme inheritance](../../../../DESIGN.md#compare-figma-bindings-with-the-active-theme) on actual consumers with `resolveForConsumer`. Compare every affected mode, inherited defaults, explicit overrides and reset. For [Winter and Royal Indigo](../../../../DESIGN.md#shared-interface-themes-in-figma), check Light and Dark with Brand Default, then an explicit brand and an unaffected sibling. Compare units as well as values. A 12px gap and a 12px corner scale independently. Document any intended density changes before migration.

## Migrate and verify

[Protect shared work](../SKILL.md#protect-shared-work) before editing. Pilot one representative owner and a customized consumer. Rebind at the source, preserving overrides, public CSS names, fallbacks and independent semantic roles. Read back the binding ID, effective mode and resolved value. Compare RGBA including alpha, paint opacity, blending and matched renders over the real background. Replay affected interactions. Stop expansion on an unexpected difference and recover only your own edits.

For each batch, repeat the original scan. Record old and new IDs, before and after counts, measured differences, exceptions and untested states in the [batch report](../../../../DESIGN.md#batch-report).

## Retire only after verification

Recheck for concurrent edits. Require explicit deletion scope, verified migration, zero remaining references to retiring IDs and resolved external usage. For a collection, check every variable plus explicit mode assignments and prototype references to the collection itself. Unknown is not zero. Keep compatibility aliases until every dependency is accounted for. After removal, rescan for broken aliases, missing bindings and lost overrides, then recheck representative renders and interactions. Report publication separately.
