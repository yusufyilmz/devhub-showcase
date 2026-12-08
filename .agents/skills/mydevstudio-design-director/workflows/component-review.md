# Review Figma components and variant sets

Use this workflow for a standalone main component, a variant set, or an instance that needs comparison with its master. Start with [review mode](execution-modes.md#review-read-only). When scoped polish is authorized, use this workflow for the initial review and follow the [baseline and dependency gate](execution-modes.md#baseline-and-dependency-gate) before editing.

## 1. Identify the component and the baseline

- Resolve the selected node to its main component and parent set, where applicable, including remote masters. Record the selected and canonical node links, component key, owning library or page, and the branch or version if known.
- Find the approved master or reference with the [library map](../references/figma-library-map.md). Compare identity, linked instances and nested dependencies. Check representative consumers for expected overrides. Treat lookalikes, detached copies and archived masters as candidates or findings until their role is confirmed.
- Use the [Figma ledger lookup](../../../../docs/designs/figma-ledgers.md) to locate likely source, stories and mappings. Verify those references in the current checkout. If canonical ownership is ambiguous or a remote master is inaccessible, record what can be checked and which comparison is blocked.

When a user supplies a live example or screenshot, identify the consuming route, trigger and visible state before matching the master by name. Follow the JSX into the imported CSS, data attributes, sample styles and applicable overrides. Use the [portfolio appearance example](page-art-direction.md#trace-the-visible-surface-before-matching-it) when two components configure the same values through different interactions.

## 2. Compare native structure, tokens and rendered states

- Inspect the scoped variant axes, values, supported combinations and defaults. Compare property names and types, text and Boolean controls, slots, exposed nested properties and instance swaps with the canonical contract. Flag missing, duplicate or misleading states only when the expected combination is supported or approved.
- Read structure across the scoped set for bindings, nested masters, Auto Layout, sizing and constraints. Resolve semantic variable aliases, style bindings and inherited or overridden modes against Tokens & Themes, Typography and the [repository design system](../../../../DESIGN.md#03-theme-and-token-foundations). Record the expected and observed role or style. A matching color in one mode can still use the wrong token.
- Render representative defaults, meaningful interaction states, actual sizes, applicable themes and relevant long or localized content. Prioritize combinations most likely to expose regressions and render any suspected visual defect. Use the [review rubric](../references/design-review-rubric.md) and [coverage guide](execution-modes.md#coverage-and-evidence). Record exactly which variants were inspected structurally and which were rendered.

## 3. Check source and Code Connect

- Verify the owning implementation and public export in the checkout. Compare approved Figma properties, defaults, slots, supported combinations and states with actual props, styling and behavior. Cite source file and symbol at the reviewed revision, with a Storybook story or fixture where available. Record intentional design-only or code-only differences and their rationale. Report runtime behavior as verified only when it was exercised.
- Read the applicable [custom](../../../../figma.config.json) or [shadcn](../../../../figma.shadcn.config.json) Code Connect configuration and the current mapping selected by it. Verify the mapped node identity and the import, props, defaults, variants and slot or swap output against the confirmed React contract. Check an applicable default and a non-default example when available.
- Record local mapping status as **matches on inspection**, **mismatch**, **missing**, **not applicable** or **Not verified**. Check target eligibility before recording a missing mapping as a gap. Record local parse or snippet validation, authenticated dry-run and Dev Mode readback separately when actually performed. A live mapping claim requires Dev Mode readback on the reviewed node. Use the [Code Connect phase](../../../plans/2026-12-08-ui-implementation-and-code-connect-plan.md#code-connect) for mapping fixes and publication.

## 4. Report findings and route fixes

Write one compact dated record per family in the active folder plan selected in the [UI Review Master Plan](../../../plans/2026-12-08-ui-review-master-plan.md). Use the [Design Review Evidence file](../../../plans/2026-12-08-figma-design-review-evidence.md#component-review-records) for wider review work and prior evidence. Link to the record from the review summary. Use the [Figma UI Ready log](../../../../docs/designs/figma-ui-ready.md) to record verified UI handoffs that meet its criteria. If repository edits are outside the requested scope, return the record in the summary. Include the owner, canonical node and key, baseline revision, reviewed scope and accepted variants, Figma renders and structural evidence, source/story and mapping evidence or gaps, verdict, and next owner. Mark inapplicable checks with a reason and unavailable evidence **Not verified**. Use **Blocked** when missing evidence prevents a decision or a blocking defect remains. Use **Improve** for actionable defects that allow review to proceed and **Keep** when the evidence supports retaining the design. Keep confirmed findings visible even when another check is blocked.

Sort findings by impact:

| Severity | When to use it |
| --- | --- |
| Blocker | Prevents safe approval or dependent work, such as a required inaccessible state, broken canonical dependency or a contract mismatch that makes a required use impossible. |
| Major | Material drift with a viable workaround, such as the wrong semantic token breaking a supported theme, a missing supported variant or a Code Connect snippet using an unsupported prop. |
| Minor | Localized craft, naming or documentation issue with limited effect on use or reuse. |

For each finding, give **severity, affected node and variant or mode, expected behavior, observed evidence, impact, smallest fix, owner and a specific recheck**. Route Figma issues to the canonical design owner, React issues to the implementation owner and mapping issues to the Code Connect owner through the [review plan handoff](../../../plans/2026-12-08-figma-design-review-plan.md#5-evidence-and-handoff).
