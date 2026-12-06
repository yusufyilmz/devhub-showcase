# Full Figma design workflow

Use for `design` mode or an explicitly authorized substantial library reconciliation. [Execution modes](execution-modes.md) controls scope, recoverability and the lighter review/polish paths. The ten lenses are original adaptations of [Figma Community techniques](../references/community-techniques.md), not installed slash commands.

## Entry contract

1. Establish scope, mode, current target nodes, actual product goal, source content, requested layouts/states, ownership and output. Read applicable repository rules, current fixtures and [Figma library map](../references/figma-library-map.md) selectively. For rollout, inventory first using [section reconciliation](section-reconciliation.md).
2. Load official Figma skills for the operation. Read existing nodes before mutation. Follow the [baseline and dependency gate](execution-modes.md#baseline-and-dependency-gate); preserve approved compositions, originals, IDs, published references and unrelated consumers.
3. Record applicable steps as `PENDING`, `PASS`, `FIX`, `N/A`, or `BLOCKED`. PASS needs evidence, N/A needs a reason. Do not spend AI/Make/image credits without approval. Use the actual required sizes rather than forcing a full-page specimen for a small component.

## 1. Component audit

Inspect existing variables/styles, component sets, relevant nested instances and real source props. Identify duplicates, detached assets, unbound roles, broken overrides and variant gaps without changing them. Build a reuse map of source symbol, native master ID, and required instance/variant. Mark families Verified / Improve / Partial / Missing / Proposal / Blocked. Preserve existing valid masters; do not bulk clone, swap or detach. PASS: owners, IDs, and missing evidence are identified.

## 2. Interface craft and premium finish

For genuinely new designs, compare two meaningfully different compositions in words. Select the one serving content, product and usability. For approved work, lock composition and create a separate proposal for a materially different layout. Use real content, clear hierarchy, disciplined spacing, intentional type and a memorable but restrained focal moment. Build one representative native specimen at the actual relevant size, then use [premium finishing](premium-finishing-pass.md). Do not multiply variants until the first specimen passes. PASS: native editable composition, visual hierarchy, matched comparison where applicable, no evident critical defects.

## 3. Token/color mapping

Map relevant UI fills, strokes, gradient stops, typography, spacing, radii and effects to existing semantic roles and modes. Preserve existing compatible variables/styles. Document legitimate fixed media/artwork values and missing roles; add scoped tokens only if warranted and authorized. Inspect relevant light/dark/alternate modes and WCAG AA contrast, including essential non-text contrast. PASS: verified bindings and usable appearances, with unknowns called out.

## 4. State coverage (when stateful)

Enumerate actual source-supported states and explicit proposals: default, hover, pressed, focus, selected, disabled, loading, empty, partial, error, success, missing media or other real conditions as applicable. Record trigger, visible content, reusable variant, interaction behavior and shipped/proposal status. Do not invent states or multiply all combinations blindly. PASS: necessary state coverage and truthful fixtures.

## 5. Motion decision

Identify transitions that explain state changes, confirm actions or guide attention. Record Keep / Add / Remove / No motion, trigger, start/end states, timing/easing, interruption and reduced-motion behavior where useful. Implement only if requested and supported. Existing runtime timing wins over speculation. A reasoned no-motion decision is valid. PASS or N/A: motion serves usability and accessibility, or is unnecessary.

## 6. Expressive imagery (optional)

Consider radiographic/collage imagery only for explicitly relevant editorial, gallery or marketing concepts. Produce isolated proposal with fallback, alt text intent, licensing/provenance and editable/export limitations if authorized. Preserve ordinary accessible presentation and source assets. Usually N/A for utilities, forms, Timeline and Services. Do not generate imagery without permission.

## 7. Camera movement (optional)

For requested tours, presentations or cinematic stories, specify focal target, camera path, bounds, scale, timing, entry/exit and static reduced-motion alternative. Keep demo wrappers separate from real masters. Usually N/A for normal app controls and content sections. Do not invent a running animation from static frames.

## 8. Independent critique and non-regression

Use [the review rubric](../references/design-review-rubric.md) and [coverage requirements](execution-modes.md#coverage-and-evidence). Compare the actual rendered baseline and revised specimen at matching content, theme, viewport/state and crop. Inspect node structure separately. Identify Red blockers, Yellow improvements, Green strengths, and Not verified gaps by node, observable issue, impact and fix. Fix in-scope Reds and high-impact Yellows, recheck affected specimens, and stop if a proposed change is worse or unauthorized. PASS: no unresolved in-scope Reds, no unaccepted visual regression, evidence for every Green.

## 9. Usability research guide (conditional)

For complex flows, record the persona, decision to validate, two to five neutral goal-based tasks, success signals, non-leading prompts, accessibility considerations and observation fields. Do not claim testing occurred unless real participants were tested. N/A for simple component/section design unless requested.

## 10. Component handoff (when shared or requested)

For new/meaningfully changed shared families, document purpose, native master links, source/fixture, anatomy, existing and new props/variants, nested instances, bindings, responsive/theme/locale coverage, states and interaction expectations. Add an editable documentation frame only if the scope warrants it; otherwise update existing documentation or report concisely. Mark React parity Verified / Drift / Proposal / Not tested and Code Connect Verified / Pending / Out of scope. Use actual node IDs, no invented links. Preserve originals and report credits. PASS: visual and native structure gates both pass, remaining gaps explicitly labeled.

## Evidence report

```text
Mode / scope / source: ...
Baseline and recovery: ...
Figma: exact master and review links
Disposition: Verified / Improve / Partial / Missing / Proposal / Blocked
Created / reused / modified / preserved: ...
Ten-step status: 1 PASS, 2 PASS, 3 FIX, 4 N/A (reason), ...
Visual gate / structure gate: independent evidence
Coverage: actual widths, themes, locales, states
Downstream consumer impact: checked / unknown / isolated
Source parity / Storybook / Code Connect: actual checks or Not verified
Credits: none / authorized action
Remaining gaps: ...
```

Do not apply full handoff requirements to a lightweight review or minor polish. Use those modes' compact reporting contract instead.
