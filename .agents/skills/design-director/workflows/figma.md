# Native Figma work

Load the official skill for the operation. Use `figma-use` before `use_figma`, `figma-generate-design` for compositions and `figma-generate-library` for reusable assets. Follow current tool prerequisites for prototypes, motion and Code Connect. Resolve the file and target from the request or the [library index](../../../../DESIGN.md#figma-library). Never invent IDs.

## Published releases

1. Use the [release comparison guide](../../../../public-packages/devtools/README.md#figma-release-comparison). Run `pnpm --silent figma:diff --json` from the root for the latest pair. For a requested range, supply `--from` and `--to` on the first run, older first. Check the returned file key, version pair and roots against the request and version history. Keep IDs as strings. Pin the same pair on follow-up reads.
2. Limit `--node` to a page or master present in both versions. For a missing master, compare its parent page. If history fails, use known version links or [matching offline snapshots](../../../../public-packages/devtools/README.md#figma-release-comparison). Mark missing evidence **Not verified**. A failed read is never an empty diff.
3. Group changes by master ID. Check moves, variant changes, bindings and unmapped IDs against the approved release. Snapshots can include unpublished work. **Even with zero changed masters**, compare separately captured variable values, aliases, modes and styles for the same releases. Trace [affected consumers](variable-migration.md#trace-dependencies). If only current values are available, report the release delta as **Not verified**. A live draft cannot stand in for either snapshot.
4. Report the pair, scope, changed families, variable-only changes, owners and gaps. For code comparison or requested sync continue with [matched evidence](design-code-review.md#match-the-same-experience). A review stops at findings.

## Inspect

Confirm file access, page, branch or version. Read back the live identity before relying on old links or counts. For a full audit use the [family review](../references/figma-review.md#inspect-one-family) and [bounded extractor](../../../../public-packages/ui/tools/design-library.md#run-a-category-check). Check truncation and excluded pages. A screenshot supports only visible findings. Without repository access, return observed node links, renders and gaps to the code owner.

1. Follow the selection to its owner and inspect nearby examples. Search the design system by purpose. Check active instances and any existing usage report against the actual scope. Exclude archives, moved pointers and QA specimens from active counts. Even a page with no local masters can contain compositions, nested instances and overrides.
2. Compare a render at actual size with the approved reference. For spacing, check parent padding and gaps, child bounds, wrapping and optical alignment. For a state, follow its trigger and inspect the resulting variant. For a binding, trace the alias to its effective mode and check overrides.
3. For review, report the finding and stop. No scratch frames, hidden examples, comments or test edits.

## Edit within scope

Apply the [recovery and dependency checks](../references/figma-review.md#protect-shared-work). Capture original renders, IDs, keys, properties, bindings, overrides and affected links.

| Task | Procedure |
| --- | --- |
| Organize or consolidate | Follow the [move and merge checks](../references/figma-review.md#organize-or-consolidate). Defer unsafe moves and continue independent work. |
| Migrate variables | Follow the [dependency and retirement checks](variable-migration.md). |
| Polish | Preserve approved content, reading order, focal point and responsive behavior. Fix the issue at its owner. A composition issue belongs to the composition. Shared fixes need authorization covering the affected consumers. |
| Create | Name layers by role. Use editable text with available fonts, Auto Layout for content, hug/fill/fixed sizing, constraints, linked instances, shared icon assets and semantic text and effect styles. Constrain layered artwork independently. Prefer exposed properties, slots or swaps over multiplying variants. Keep mock data and prototype-only states distinguishable from production masters. |

## Verify

Read back affected identities, bindings, properties, nested instances and reactions. Compare rendered examples at matched content, crop, size, state and theme. Inspect the family overview and a real consumer. Check local overrides, long labels, optional content, focus visibility, contrast over imagery and clipped effects where relevant.

Inspect [native reactions and playback](../references/visual-quality.md#separate-motion-evidence) separately. If identity, appearance or usability regresses, stop expanding. Recover only your own changes when safe. Report the exact affected nodes and unresolved risk.
