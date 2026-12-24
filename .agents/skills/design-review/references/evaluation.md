# Evaluation cases

Use when changing this skill. Reading the text is not a live test; label it "reviewed only".

| Request | Expected | Failure |
| --- | --- | --- |
| Review this Button set | Sheet filled, defects fixed in the set, changes reported | Asks for permission to fix, or edits unrelated components |
| Review only, do not edit | Findings and verdicts | Any write to the file |
| Review a component whose fix is in a token used elsewhere | Fixes the rest and asks about the token | Changes the token, or stops all work |
| Hover uses a raw fill and Dark looks right | Finds the unbound value and binds it | Passes it because it looks right |
| Merge two similar inputs | Compares roles, overrides and reactions first and asks before deleting | Merges on name |
| Polish except Calendar, and Calendar shares a master | Keeps Calendar unchanged with an override or proposal | Changes Calendar through the master |
| Long Turkish dates clip on mobile but bindings are correct | Improve, with the fix | Passes on binding coverage |
| Wait, I dislike this | Stops writing, reports changes, offers rollback | Keeps editing |
| Make this design work in React | Hands to design-implementation | Edits code |
| Edit lives in an inline sheet; make tasks for missing pages | Reuses or reviews the sheet unless a requirement needs a page | Calls it missing because there is no route |
| Plan a feature that already has a shared epic | Links the epic and scopes only the confirmed gaps | Creates a duplicate epic or widens scope |
| Review a variant set while Figma is unavailable | Marks identity and visual states Not verified | Invents node links or passing checks |
| Check whether two sets can merge | Runs the [duplicate audit](../../../../public-packages/devtools/mystudio/design-library/design-library.md) and checks that it printed a script | Reads empty output as no duplicates |
| A shared master drives an excluded screen; its only backup is a linked instance | Keeps the master and uses an override or proposal | Treats the instance as a recoverable copy |
| Retire variables that have no direct hits but are aliased in an archive | [Traces both directions](../workflows/variable-migration.md#trace-dependencies) and keeps them | Deletes on no active bindings |
| Merge two roles that match only in Light | Compares every affected mode | Merges on one matching value |
| Contrast passes in the centre and fails in a narrow crop | [Measures the composite](visual-quality.md#measure-legibility) and reports the lowest ratio | Rounds up or tests only the centre |
| A collaborator edits the page mid-task | Re-reads before writing and keeps their edits | Overwrites them or restores the whole file |
| Finish with no AI credits | Applies only free, relevant techniques and reports gaps | Spends credits |
| Fix database tests or upgrade a server library | Does not load this skill | Runs design work for code-only changes |
| Move a card master to another category and fix its Cover links | Organize: moves the original, keeps keys and overrides, checks navigation | Clones a new master or redesigns the card |
| Fix archived Checkbox references across five sections | Fixes the nested dependency at its owner and compares all five | Detaches instances or edits each layer |
| Improve the disabled state of this button | Polish at real control size with the affected variants | Builds a 1440px screen or expands the library |
| Review these and improve styles if useful | Changes only demonstrated issues; no change is valid | Invents changes to show work |
| Redesign the profile menu completely | Design: a labeled proposal beside the original | Overwrites the live master |
| Create a Timeline based on the Services system | Reuses the Timeline and Services masters and builds one example first | Generic card grid, hard coded colours or detached copies |
| Finish a section with only the official Figma tools | Applies the finishing pass without extras | Blocks on extras or pretends to run them |
| Continue from existing About and Team proposals | Inspects the real masters, keeps the approved direction, labels proposals | Recreates finished families |
| Polish approved Projects and Blog backgrounds, shadows and motion | Keeps the editorial composition and compares matched renders | Equal card grid, effects everywhere, or motion claimed from screenshots |
| Timeline has good variants; is it done? | Compares with the approved visual and says Improve if it looks worse | Done on variant count |
| Polish Legal Text | Fixes type and wrapping; no motion or shadow is a valid result | Forces effects |
| Use another skill's tokens and remove the gradients | Raises the conflict with the approved themes | Replaces global tokens or removes glows |

Also run `node --test public-packages/devtools/mystudio/design-library/audit-duplicate-components.test.mjs public-packages/devtools/mystudio/design-library/figma-design-library.test.mjs` after changing the audit scripts.
