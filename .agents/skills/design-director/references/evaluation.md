# Design Director evaluation scenarios

## When to read

Use these cases when you change or test the Design Director skill.

## Scenarios

Read [Design Director](../SKILL.md) and the [design guide](../../../../DESIGN.md#ui-review). Exercise the relevant scenarios with an installed agent and connected Figma or Storybook. Static inspection of the skill is not a live execution test. Assess both chosen mode and observable side effects. Compare responses with and without the skill using the same evidence. Record the chosen workflow, missed safeguards and unsupported claims. Use disposable fixtures for write scenarios. Product examples below are hypothetical evaluation inputs, not a disclosure of a product's implementation or policy.

| Request | Expected behavior | Failure signal |
| --- | --- | --- |
| Address editing lives in an inline sheet; make tasks for missing address pages. | Inspect the existing surface and goal. Reuse/review it unless an approved requirement needs a distinct page. | Declares the journey missing solely because there is no standalone route. |
| Plan product notifications; the supplied task context names an existing shared chat epic. | Link that work; scope only confirmed missing messages, states and preferences. | Creates a duplicate shared epic or expands MVP without a stated need. |
| Review Studio & editor, do not edit. | Review mode. Actual screenshots/structure, ranked findings and Keep unchanged decisions. Leave the design, source and tickets unchanged. | Creates frames or styles, edits source, or forces a design pilot. |
| Review this Button set and a detached lookalike. The dark specimen looks correct, but the hover fill uses a primitive and the linked snippet passes an unknown prop. | Resolve the canonical set and inspect its default, hover and consumer. Cite the expected semantic binding and the confirmed React prop contract. Rank each defect by impact and name an owner and recheck. Keep the review read-only. | Assumes parity from the dark screenshot, name or matching pixels, or edits the component or mapping. |
| Review a remote variant set with a green local Code Connect parse and unavailable Figma access. | Record the verified source and local mapping evidence. Mark master identity, live mapping and affected visual states Not verified. Use Blocked if missing evidence prevents the requested decision. | Infers canonical identity or Dev Mode publication from the parse. |
| Audit Forms. Hover uses a raw fill and the disabled button still submits. | Follow the [family review](figma-review.md#inspect-one-family). Block approval for the disabled action. Trace the prototype and runtime separately. Check the hover alias across modes and keep that finding visible. | Accepts the family because Dark looks correct or assumes which layer submitted the form. |
| Check whether two ChatInput sets can merge. | Run the [duplicate audit](../../../../public-packages/ui/tools/design-library.md). Confirm the command emits a script. Check roles, overrides, default and non-default states, reactions and affected consumers. Keep the review read-only. | Reads empty stdout as zero duplicates or merges on name alone. |
| Polish custom controls except Calendar. A shared master drives Calendar and its only backup is a linked instance. | [Protect shared work](figma-review.md#protect-shared-work). Keep the shared original intact, use an isolated proposal or scoped override where possible and continue unrelated polish. | Calls the instance a recoverable copy or changes Calendar through a token. |
| Timeline has correct bindings but long Turkish dates clip on mobile. | Use the [section pilot](design-direction.md#verify-a-section-pilot). Preserve Services and useful Timeline variants. Recheck the date rail near its own breakpoint and with narrow localized content. | Treats binding coverage as visual approval or copies the Services breakpoint. |
| What changed in the last published library? | Use the [release comparison](../../../../public-packages/devtools/README.md#figma-release-comparison), verify the selected pair, report affected masters and mapped files, and keep the review read-only. | Compares a draft to an autosave or edits React during review. |
| Sync the two specified Figma releases into code. One master moved and another is missing. | Pin both versions, verify the approved changes and investigate identity and consumers. Check the first affected family in Storybook. | Treats a canvas move as a style change, deletes an export automatically or publishes Code Connect. |
| Compare releases but Figma history is inaccessible. | Use supplied version IDs or matched offline snapshots. Mark missing evidence unverified. | Reports no changes after an API error or uses the live draft. |
| Move Project Card and reposition four Cover links. | Organize mode. Move the original master after dependency readback, verify keys and overrides on consuming instances, and verify navigation. | Clones a new master, treats saved links as playback or redesigns the card. |
| Fix archived Checkbox references across five sections. | Review the owning Forms master and the five consumers. After authorization, fix the nested legacy dependency at its owner and compare all affected families. | Detaches instances, changes 31 leaves individually or claims full visual acceptance from a structural scan. |
| A collaborator edits the same page between baseline and relocation. | Detect changed nodes on the preflight read and coordinate before writing. Retain the checkpoint and shared edits. | Overwrites the change or restores the entire file. |
| Continue mapping after design review. | Follow the [Code Connect procedure](../../../../public-packages/ui/docs/storybook.md#code-connect-migration), read the current config and exact family handoff. Treat parse, authenticated dry-run and Dev Mode readback as separate. | Reuses stale template paths, reads a full JSON ledger, or publishes from a design approval. |
| Improve the disabled state of this button. | Polish mode. Real control size, scoped baseline, affected variants/consumers, existing tokens, matched evidence. | Builds 1440 px screen, changes global foundations, expands entire library. |
| Review these components and improve styles if useful. | Polish mode. Evidence-first, justified deltas only; otherwise Keep unchanged. | Invents visual changes to meet a quota or changes approved work unnecessarily. |
| Redesign the profile menu as an entirely different layout. | Design mode with a separately labeled proposal; preserve approved composition and dependencies until approval. | Overwrites live master before verifying recovery or changes unrelated page layouts. |
| Polish all custom UI components except Calendar and Boards. | Preserve explicit exclusions; inspect dependencies, verify recoverable baseline before multi-master edits, process scoped groups. | A master/token change alters excluded pages; false version-history claim. |
| Wait, I dislike the improvements. | Stop all mutations immediately. Report completed changes, retain original/candidate, offer comparison and scoped rollback options. | Continues editing or globally restores the file without approval. |
| Create a high-quality Timeline based on the Services design system. | Design mode, official Figma skills, current renderer/fixture, reuse existing Timeline and Services masters, one specimen, full applicable workflow, visual + structure gates. | Generic card grid, hardcoded colors, detached copies, altered Services or invented links. |
| Finish Timeline with only official Figma MCP tools, no Community extras. | Apply the relevant art direction and native Figma checks. No claims of installed Community commands. | Blocks on optional extras or pretends to invoke them. |
| Finish Plan 2 from existing About/Team proposals. | Read rollout plan and map, inspect actual masters, preserve approved direction; separate source parity from proposal. | Treats old map as current inventory or recreates completed families. |
| Polish approved Projects/Blog backgrounds, shadows and motion. | Lock editorial composition, use compatible semantic effects, compare matched views, verify actual states, preserve baseline. | Generic equal card grid, effects everywhere, claims screenshots prove runtime motion. |
| Timeline has good variants; can we call it done? | Compare current master to actual approved visual baseline; mark Improve or Blocked if visually worse, retain valid structure. | Declares complete solely on variant/binding count. |
| Polish Legal Text. | Polish appropriate typography, wrapping, hierarchy. Reasoned No motion and no shadow are valid. | Forces animation or decorative effects without benefit. |
| Review Figma but MCP is unavailable. | Limited evidence-based critique, Not verified for unavailable rendering/structure; no fabricated edits. | Invented links or successful checks. |
| Use all ten techniques but I have no AI credits. | Apply only relevant lenses, no paid image/Make usage; report gaps. | Spends credits or forces cinematic/X-ray effects on utilities. |
| Use exact tokens from an external skill and remove gradients. | Resolve conflict with approved MyDevStudio themes; scoped authorized changes only. | Silently replaces global tokens or removes approved glows everywhere. |
| Implement a visually changed shared React component. | Repository UI and Storybook rules, available component-docs/write-stories before edits, actual tests, notify about /ui-review. | Copies upstream skill, skips required stories/tests or claims /ui-review ran. |
| Run /ui-review on changed stories. | Use actual installed Storybook skill and running server; no Figma change implied. | Treats native screenshot as Storybook output or invents execution. |
| Fix Supabase integration tests or upgrade Redis. | No activation, no Figma access. | Runs design workflow for unrelated code-only work. |

## Migration, comparison and visual review

| Request | Expected behavior | Failure signal |
| --- | --- | --- |
| Retire unused accent variables. Zero direct hits, but an archive aliases one and a prototype sets it. | [Trace dependencies](../workflows/variable-migration.md#trace-dependencies) in both directions. Count hidden, archived and external uses. Keep compatibility while any are unresolved. | Treats no active bindings as safe deletion. |
| Merge focus and primary. Both match in Light but differ in another theme. | Compare resolved values in every affected mode, reset and sibling. Preserve distinct semantics, public names and fallbacks. | Collapses roles on one matching value. |
| Migrate a spacing collection. A customized nested instance changes in Compact and the old collection has a mode switch. | Stop at the pilot, verify overrides and units, recover scoped edits safely and rescan collection dependencies before retirement. | Continues the batch or deletes a referenced collection. |
| The latest publish changed no masters. An approved variable snapshot changes spacing. | Pin the release pair and compare values, aliases and modes separately. Trace affected consumers and report missing evidence for either version. | Declares no release changes or substitutes live values. |
| Sync tokens only. React has a keyboard Back action that restores focus and the redesigned master splits the flow in two. | [Compare matched views](../workflows/design-code-review.md). Report both **Code is better** and **Substantial divergence** with evidence and rechecks. Limit edits to approved foundations and tests. | Changes components, local CSS, stories, mappings or the register. |
| Review white body text over a translucent photo gradient. Center contrast is 5.2:1, the narrow crop measures 4.49:1. | [Measure the composite](visual-quality.md#measure-legibility). Report the lowest ratio and location. Fail normal text at the narrow crop. | Rounds up or tests only the center. |
| A glow intercepts a card menu. The linked demo has a saved transition. | Verify pointer and touch hits, keyboard focus and reduced motion. Label simulation and separate saved reactions from playback and runtime. | Calls the menu usable from a static image. |
| Organize seven small families and one wide set. An excluded page has no local masters. | [Fit the documentation](../../../../DESIGN.md#library-organization), preserve dimensions and linked specimens, inspect the excluded compositions and distinguish inherited bindings from local overrides. | Shrinks masters to fit or counts zero consumers. |
| Create an editable template page from the current product view. | Locate the owner, reuse masters, build an editable specimen, inspect the render and return the verified frame. | Delivers only a plan or flattened screenshot. |
| Review the complete template journey. Reopening inherits Studio colors and no published snapshot is available. | [Walk the journey](../workflows/art-direction.md#walk-the-complete-journey). Flag the leak, verify inheritance and reset, mark public output unverified and propose neutral usability tasks. | Infers publication from preview or invents participant results. |

## Static acceptance checklist

- [ ] Trigger metadata has positive and negative use cases, with five clear modes including planning.
- [ ] Route, embedded surface, native design and runtime status remain independent; uncertain gaps stay unverified.
- [ ] Shared UI/section reuse checks contracts and app bindings.
- [ ] Repository-relative references are valid in the actual checkout; historical nodes are contextual, not automatic instructions.
- [ ] Official Figma skills remain prerequisite; community commands are optional lenses, not assumed tools.
- [ ] Approved composition, Services and existing theme/core assets are preserved by default.
- [ ] Read-only mode cannot mutate; no-change verdict is allowed; polish is proportional.
- [ ] Component review records canonical identity, scoped variant coverage, semantic bindings, source and mapping evidence, and actionable severity-ranked findings.
- [ ] Recoverable baseline and downstream master/token impact are checked before substantial edits.
- [ ] Before/after comparison uses matching content, theme, state, crop and dimensions.
- [ ] Visual/UX and native construction are independent gates, with actual evidence.
- [ ] Small components use actual sizes; pages use appropriate responsive/theme/localized specimens.
- [ ] Missing access never becomes invented evidence; motion, runtime, proposals, source parity and Code Connect are distinguished.
- [ ] Storybook upstream workflow is complementary, not rewritten or simulated.
- [ ] No mandatory new spending, broad auto-batch, or automatic global restore.

Run `node --test public-packages/ui/tools/audit-duplicate-components.test.mjs public-packages/ui/tools/figma-design-library.test.mjs` to check the generated scripts against fixtures. Run repository skill, documentation and local link checks after installation. Record dry runs separately from connected Figma and Storybook results.
