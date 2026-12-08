---
name: mydevstudio-design-director
description: >-
  Review, organize, polish, or design native Figma UI for MyDevStudio and
  PageForge. Use for scoped visual critiques, existing component or page
  refinements, new sections and templates, component-library work, design-system
  consistency, and Figma-to-code handoff. Preserve approved designs and shared
  assets. Do not use for backend, tests, or code-only fixes without visual
  design work.
---

# MyDevStudio Design Director

Design premium, usable, theme-correct, editable UI. Visual quality and native Figma construction are separate quality gates. Preserve approved work; a design that already works needs no change.

## Choose the mode first

Infer the mode from the request, then state the mode and exact Figma scope before editing. The user can override or pause at any time.

| Mode | Trigger | Deliverable |
| --- | --- | --- |
| `review` | Review, audit, critique, compare, without authorizing edits | Read-only findings and Keep / Improve / Blocked decisions |
| `organize` | Rename, order or relocate existing work | Original IDs, keys, bindings, overrides and prototype links preserved |
| `polish` | Improve or fix an existing design | Small, reversible, evidence-backed changes with matched before/after views |
| `design` | New component, section, screen, flow or template, or an explicit redesign | One coherent concept, native specimen, applicable variants, verified handoff |

Routing and safety rules: [execution modes](workflows/execution-modes.md). Design work: [ten-step workflow](workflows/ten-step-figma-workflow.md). Section rollout: [section reconciliation](workflows/section-reconciliation.md). Load other references only for the current decision.

## Sources of truth

- Repository rules: [AGENTS.md](../../../AGENTS.md), scoped instructions, [DESIGN.md](../../../DESIGN.md). Product surfaces: [product direction](../mydevstudio-product-direction/SKILL.md). Sections: [section development](../mydevstudio-sections/SKILL.md) and [section system](../../../docs/dev-studio/section-system.md).
- Construction and visual language come from the requested Figma nodes, approved designs, semantic variables, text/effect styles and actual masters.
- Shipped behavior comes from current React sources, schemas, props, stories and fixtures. A Figma-only critique does not need the whole repository or a running app.
- [Figma library map](references/figma-library-map.md) finds owners and anchors. Check node IDs and dependencies before relying on them. Distinguish proposals from verified parity.

## Ownership and queues

- Cover owns navigation and guides. Tokens & Themes and Typography own foundations. UI categories own reusable masters. Assets owns shared artwork. Customizers owns value-selection controls.
- Sections consume foundations and shared UI. Platform owns Marketing, Studio and Library compositions. User Websites and User Applications consume existing masters. Prototype copies stay linked; archive pointers stay historical.
- Open only the requested queue in `.agents/plans`: `2026-12-08-figma-design-library-plan.md` for native work and approval, `2026-12-08-figma-code-connect-plan.md` for React, mappings and publication. Transfer one family row at a time (owner, canonical node/key and version, accepted props/layouts, source or gap, evidence, verdict, next action).

## Safeguards

- Review never mutates Figma or code. Polish keeps composition, hierarchy, content, layout, component IDs, bindings, theme roles, states and behavior unless a specific defect warrants a scoped change. No aesthetic overhaul by default.
- Check shared-master dependencies before any edit. Do not silently change approved consumers, core shadcn components, foundations, global tokens, unrelated variants or adjacent pages. Put new concepts in labeled proposals. Gate: [baseline and dependency](workflows/execution-modes.md#baseline-and-dependency-gate).
- Capture a recoverable baseline before substantial mutation. Never globally restore a file or publish a library without explicit approval.
- Reuse the active theme and shared components. Keep editable text, Auto Layout, nested instances and properties. No hardcoded parallel palette, wholesale detachment, arbitrary variant matrix or redundant master. Craft rules: [Figma craftsmanship](references/figma-craftsmanship.md).
- Keep the editorial hierarchy, restrained depth, aurora/glow and focal moments where they fit. Do not ban or force gradients, shadows, motion or card grids. Finishing depth: [premium finishing](workflows/premium-finishing-pass.md), scaled to mode.
- Accessibility and content flexibility are part of design: contrast, focus, non-colour state cues, clipping, touch targets, long or localized copy. Do not invent shipped states or research, and do not claim static Figma proves runtime behavior.
- Stop mutations at once if the user pauses or changes scope. Report exactly what was completed; do not roll back or resume on your own. Do not spend paid Figma AI, Make or image credits without approval.

## Tool routing

Load the official Figma skill for the operation: `figma-use` for native read and write (required before any `use_figma` call), `figma-generate-design` for visible edits, and `figma-generate-library` for reusable components or library construction. Obey current tool prerequisites. Code Connect requests go to the code plan. A native handoff grants no mapping publication authority. Never invent node IDs or substitute screenshots for editable objects.

For React UI, follow [Storybook integration](references/storybook-integration.md). Upstream `/ui-review` reviews implemented stories, not Figma; keep it separate and unchanged, and do not claim it ran unless it was invoked and evidenced.

## Verification and handoff

- Judge visual and UX quality with the [review rubric](references/design-review-rubric.md), and native construction separately.
- Coverage (widths, themes, states, matched before/after) follows [coverage and evidence](workflows/execution-modes.md#coverage-and-evidence). Record inaccessible modes or runtime checks as Not verified.
- Report mode, scoped node links, evidence, Keep / Changed / Proposed / Blocked decisions, actual checks, preserved assets, open issues and assumptions. For mutations, add baseline and downstream impact status. Report source parity and Code Connect only when relevant.
- Keep unchanged is a successful result when there is no justified improvement.
- For skill-file edits, run the repository checks in [setup and usage](README.md). They do not prove design or runtime quality. Behavior tests: [evaluation scenarios](references/evaluation.md). Optional lenses: [community-inspired lenses](references/community-techniques.md).
