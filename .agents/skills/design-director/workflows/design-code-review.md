# Compare approved design with shipped behavior

For releases, [pin the pair](figma.md#published-releases) first. Otherwise confirm the [approved master](../references/figma-review.md#inspect-one-family), target revision and requested surfaces. A comparison is read-only. Distinguish an approved design from a draft, moved example or implementation proposal.

## Match the same experience

1. Look up the master in the [family register](../../../../DESIGN.md#look-up-a-record). Confirm ID, key, variant and dependencies. For a removed ID, follow the parent, replacements and existing consumers before recommending retirement.
2. Follow the [public export](../../../../public-packages/ui/package.json) into the implementation, styles, tests, colocated story and a real caller. Check actual imports, props, defaults, supported states, slots, swaps and overrides. Identify what the app supplies. A story may stub a callback or omit a permission check.
3. Match content, fonts, crop, width, theme, density and state in the approved render, Storybook and consuming screen. Compare default and non-default states. Exercise the same keyboard, pointer, touch and recovery paths where relevant. Apply the [visual checks](../references/visual-quality.md) and [parity checks](../references/parity.md). Document missing views and intentional exceptions.

## Attribute each difference

Trace a differing property from the master through its resolved alias and WEB syntax to the [loaded stylesheet](../../../../public-packages/ui/src/styles/tokens/index.css), computed style and overriding selector. Check an unrelated consumer. Separate shared values or presets from component defaults, host layout, content, stale fixtures and prototype simulations. Count a shared cause once and list its affected families.

| Finding | Evidence and recommendation |
| --- | --- |
| **Code is better** | Show the user benefit at matching settings, such as a reachable Back action that restores focus on mobile. Preserve that behavior and propose a design update. |
| **Substantial divergence** | Identify the change in structure, variant contract, interaction, accessibility or responsive behavior and who it affects. Request the specific decision needed before replacing approved behavior. |
| Match or smaller difference | Record what was actually checked, the responsible layer and the smallest correction or reason to keep it. |

Both findings can apply to one state. Without comparable evidence mark the conclusion **Not verified**. Report the master, story, caller, expected and observed result, impact, owner, recommendation and recheck. Keep design approval, browser behavior and [mapping verification](../references/parity.md#handoff) independent.

## Apply an authorized sync

- Reproduce the gap before editing. Follow the [UI workflow](../../repo-ui/SKILL.md) and [Storybook prerequisites](../../../../AGENTS.md#storybook). Verify shared changes on one family and a customized consumer before expanding. Recheck the comparison at identical settings, including an unaffected sibling and a reset.
- **Tokens only** limits edits to approved shared tokens, theme options or presets and focused foundation tests. Leave component implementations, local CSS, stories, consumers, mappings and the migration register untouched. Report component differences even if the fix looks obvious. Check the final diff against that scope.
- For separately authorized component changes, run the [affected checks](../../../../DESIGN.md#visual-verification-and-checks) and exercise the real consumer. Stop expansion on regression. Report applied, already matched, deferred and unverified items separately. Keep Figma edits, tracker updates and publication separately authorized.
