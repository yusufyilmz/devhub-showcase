# Native Figma work

Use the connected tool's current prerequisites for inspection, design, libraries or motion. Resolve the file and target from the request or the host's design guide. If only a screenshot is available, limit findings to what it shows.

## Published releases

1. Follow the [Figma UI handoff](../../../../DESIGN.md#figma-ui-handoff). Run `pnpm --silent figma:diff --json` from the root for the latest pair. For a requested range, supply `--from` and `--to` on the first run, older first. Check the returned file key, version pair and roots against the request and version history. Keep IDs as strings. Pin the same pair on follow-up reads.
2. Limit `--node` to a page or master present in both versions. For a missing master, compare its parent page. If history fails, use known version links or [matching offline snapshots](../../../../tools/dev-tools/README.md#figma-release-comparison). Mark missing evidence **Not verified**. A failed read is never an empty diff.
3. Group changes by master ID. Use `pnpm --silent lookup "<master-id>" --package @shared/ui --limit 3` to check the register. Check the linked release, affected variants, bindings, current exports, stories, tests and consumers. Snapshot differences can include unpublished work. Verify changed variable values separately. Resolve unmapped or removed IDs before proposing a new component or retiring an export.
4. For review, report the version pair, scope, changed families, code owners and gaps, then stop. For a code sync, follow the [UI workflow](../../repo-ui/SKILL.md) and [Storybook prerequisites](../../../../AGENTS.md#storybook) before editing. Apply confirmed shared changes first, run [parity checks](../references/parity.md) on one family and a consumer, then expand within scope. Report applied, already matched and unverified items separately. Edit Figma, update tickets or publish only when separately requested.

## Inspect

1. Confirm the live page, selected node, main component, set and owning library as applicable. Inspect the nearest meaningful parent and linked examples. Treat names, historical indexes, lookalikes and usage counts as leads. Exclude archives, moved pointers and QA specimens from active usage.
2. Compare a render at actual size with the approved reference. For spacing, check parent padding and gaps, child bounds, wrapping and optical alignment. For a state, follow its trigger and inspect the resulting variant. For a binding, trace the alias to its effective mode and check overrides.
3. For review, report the finding and stop. No scratch frames, hidden examples, comments or test edits.

## Edit within scope

Capture the original render, IDs, keys, properties, bindings, overrides and affected links. Check one real consumer and any shared dependency at risk. Coordinate one writer per shared owner and serialize writes to the same file. Re-read targets if another editor may have changed them. Before moving a published set or crossing files, verify that component identity, consumer links and prototype destinations can survive the move. If uncertain, defer that move and continue independent work.

| Task | Procedure |
| --- | --- |
| Organize | Move originals. Keep families, masters and linked examples easy to find. Reflow canvas groups without resizing the UI. Check bounds, overlap, navigation and prototype destinations. |
| Consolidate | Confirm equivalent semantics and consumer contracts. Map old properties, variants and reactions. Test real overrides before a wider migration. Preserve compatibility where consumers remain. Never silently retire a family. |
| Polish | Preserve approved content, reading order, focal point and responsive behavior. Fix the issue at its owner. A composition issue belongs to the composition. Shared fixes need authorization covering the affected consumers. |
| Create | Build with editable text, Auto Layout, appropriate sizing and constraints, linked instances and semantic styles. Prefer exposed properties, slots or swaps over multiplying variants. Keep mock data and prototype-only states distinguishable from production masters. |

## Verify

Read back affected identities, bindings, properties, nested instances and reactions. Compare rendered examples at matched content, crop, size, state and theme. Inspect the family overview and a real consumer. Check local overrides, long labels, optional content, focus visibility, contrast over imagery and clipped effects where relevant.

Check saved motion targets, keyframes and actual playback separately. Preserve equivalent feedback with reduced motion. If identity, appearance or usability regresses, stop expanding. Recover only your own changes when safe. Report the exact affected nodes and unresolved risk.
