# Compare design with code

Comparing reads both sides. Fixes follow [what may change](../SKILL.md#what-may-change).

## Published releases

1. Read the [release comparison guide](../../../../public-packages/devtools/README.md#figma-release-comparison). Run `pnpm --silent figma:diff --json` for the latest pair, or give `--from` and `--to` on the first run, older first. Keep IDs as strings and reuse the same pair.
2. Use `--node` only for a page or master present in both versions. If history cannot be read, use known version links or matching offline snapshots. A failed read is never an empty diff.
3. Group changes by master ID. Check moves, variants, bindings and unmapped IDs. Compare variable values, aliases and modes too, even when no master changed. Mark the release delta Not verified when only current values are available.
4. Report the pair, changed families, variable-only changes, owners and gaps.

## Match the same experience

1. Find the master in the [family register](../../../../DESIGN.md#look-up-a-record) and confirm ID, key, variant and dependencies. For a removed ID find its replacement and consumers before suggesting retirement.
2. Follow the [public export](../../../../public-packages/ui/package.json) to implementation, styles, tests, story and a real caller. A story may stub a callback or skip a permission check.
3. Match content, fonts, width, theme, density and state. Fill the [property sheet](../../design-review/references/property-sheet.md) with both sides.

## Attribute each difference

Trace it from the master through alias and WEB syntax to the loaded stylesheet, computed style and overriding selector. Count a shared cause once and list what it affects.

| Finding | What to do |
| --- | --- |
| **Code is better** | Show the user benefit. Keep the behavior and propose a design update |
| **Substantial divergence** | Name the change in structure, contract, interaction or accessibility and ask before replacing approved behavior |
| Match or small difference | Record what was checked and make the smallest fix |

## Sync

Reproduce the gap before editing. Verify a shared change on one family and one customized consumer before expanding, then recheck at the same settings, including an unaffected neighbour.

**Tokens only** changes approved shared tokens, theme options or presets and their tests, and nothing in components, local CSS, stories, mappings or the register. Report component differences instead.

Report applied, already matching, deferred and unverified items separately.
