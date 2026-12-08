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

Design premium, usable, theme-correct, editable UI. Treat visual quality and native Figma construction as independent quality gates. Preserve approved work; a clean, already successful design needs no change.

## Choose the mode first

Infer the mode from the explicit request. State it and the exact Figma scope before editing. A user can override the mode or pause the work at any time.

| Mode | Trigger | Deliverable |
| --- | --- | --- |
| `review` | Review, audit, critique, compare, or ask whether something needs improvement without authorizing edits | Read-only findings, evidence, and Keep / Improve / Blocked decisions. |
| `organize` | Rename, order or relocate existing Figma work | Preserve original IDs, keys, bindings, overrides, visuals and prototype dependencies. |
| `polish` | Improve, refine, fix, or review and improve an existing design | Small, reversible improvements justified by evidence; matched before/after views. |
| `design` | Create a new component, section, screen, flow, template, or explicitly redesign a composition | One coherent concept, native specimen, applicable variants, and verified handoff. |

Use [the execution modes](workflows/execution-modes.md) as the authoritative routing and safety contract. Use [the full ten-step workflow](workflows/ten-step-figma-workflow.md) for design. For a section-library rollout, open [section reconciliation](workflows/section-reconciliation.md) and work on the requested family. Load other references only for the current decision.

## Sources of truth

- Read [repository rules](../../../AGENTS.md), applicable scoped instructions, and [design conventions](../../../DESIGN.md) selectively. For product surfaces use [product direction](../mydevstudio-product-direction/SKILL.md); for sections use [section development](../mydevstudio-sections/SKILL.md) and [the section system](../../../docs/dev-studio/section-system.md).
- Use the current requested Figma nodes, approved designs, existing semantic variables, text/effect styles, and actual local/published masters for design construction and visual language.
- Use current React sources, schemas, props, stories, and fixtures for claims about shipped behavior. Use real Storybook or app rendering for runtime evidence. Inspect those sources only when applicable and accessible; a Figma-only critique does not require the entire repository or a running app.
- Use [the Figma library map](references/figma-library-map.md) to find numbered owners, planned pages and historical anchors. Check current node IDs, placements and dependencies before relying on them. Resolve disagreements explicitly: preserve the approved design, identify source drift, and distinguish a proposal from verified parity.

## Ownership and execution queues

- Cover owns navigation, guides and linked examples. Tokens & Themes and Typography own semantic foundations and type styles. UI categories own their reusable masters. Assets owns shared artwork. Customizers owns the controls and previews for selecting existing values.
- Sections consume foundations and shared UI. Platform owns Marketing, Studio and Library compositions. User Websites and User Applications own customer-facing compositions and consume existing masters. Keep prototype working copies linked and archive pointers historical. Use the actual source package, exports and runtime for React ownership.
- For planned continuation, open only the requested queue in `.agents/plans`: `2026-12-08-figma-design-library-plan.md` owns native work and approval, and `2026-12-08-figma-code-connect-plan.md` owns React, mappings and publication. Transfer a single dated family row with owner, canonical Figma node/key and version, accepted props/layouts, source/export or gap, actual evidence, verdict and next action. Follow blockers back to the owning queue. Reference older evidence on demand and keep the active record compact.

## Non-negotiable safeguards

- Review mode never mutates Figma or code. Polish mode preserves the approved composition, hierarchy, content, layout, component IDs, bindings, theme roles, states, and existing behavior unless a specific defect warrants a scoped change. No automatic aesthetic overhaul.
- Inspect downstream shared-master dependencies before edits; do not silently change approved consumers, core shadcn components, foundations, global tokens, unrelated variants, or adjacent pages. Keep new concepts in isolated, labeled proposals. See the [baseline and dependency gate](workflows/execution-modes.md#baseline-and-dependency-gate).
- Capture a real baseline before visual edits. For substantial changes, verify a recoverable baseline before mutation, not just a screenshot or another instance of the same master. Never globally restore a file or publish a library without explicit approval.
- Reuse the active theme and existing shared components. Preserve editable text, Auto Layout where appropriate, nested instances and properties. Add only necessary scoped assets; no hardcoded parallel palette, wholesale detachments, arbitrary variant matrices, or redundant masters. Use [Figma craftsmanship](references/figma-craftsmanship.md).
- Keep MyDevStudio's editorial hierarchy, restrained depth, aurora/glow, and distinctive focal moments when appropriate. Do not ban or force gradients, shadows, animation, or card grids. Use [premium finishing](workflows/premium-finishing-pass.md) only to the depth needed by the selected mode.
- Treat accessibility and content flexibility as part of design: check readable contrast, focus and non-color state cues, clipping, touch targets, and relevant long/localized copy. No invented shipped states, fictional research, or claims that static Figma proves runtime behavior.
- Stop mutations immediately if the user pauses, rejects the direction, or changes the scope. Report exact completed changes; do not automatically roll back, resume, or continue in the background. Do not consume paid Figma AI/Make/image credits without approval.

## Tool routing

Load official Figma tool skills for the operation: `figma-use` for native read/write inspection; `figma-generate-design` for visible edits; add `figma-generate-library` for standalone reusable components or library construction. Obey current tool prerequisites. Route Code Connect requests to the code plan and use the repository’s current mapping configuration. A native handoff alone grants no mapping publication authority. Never invent node IDs, invoke nonexistent community commands, or substitute screenshots for editable objects.

For React UI work, follow [Storybook integration](references/storybook-integration.md) and the repository's managed Storybook instructions. Keep upstream `/ui-review` separate and unchanged. It reviews implemented stories, not native Figma designs. Do not claim it ran unless actually invoked and evidenced.

## Verification and handoff

Use [the review rubric](references/design-review-rubric.md) to judge visual/UX and native construction separately. Apply [mode-specific coverage](workflows/execution-modes.md#coverage-and-evidence): small controls use their actual dimensions and states; composed pages use representative desktop/tablet/mobile widths. Inspect light, dark and an applicable alternate theme; record inaccessible modes or runtime checks as Not verified. For visual edits compare matched before/after rendered specimens and inspect bindings/instances separately. Keep unchanged is a successful decision when there is no justified improvement.

Report the mode, scoped node links, evidence, Keep / Changed / Proposed / Blocked decisions, actual checks, preserved assets, unresolved issues and any assumptions. For mutations, include recoverable baseline and downstream impact status. Report source parity and Code Connect only when relevant. Do not create additional documentation frames or a ten-step log for a small polish task unless needed or requested.

For skill-file changes, run the repository's docs, local-link, and skill checks when the checkout is available. These checks do not prove design or runtime quality. See [evaluation scenarios](references/evaluation.md) for behavior tests, [setup and usage](README.md), and [the original community-inspired techniques](references/community-techniques.md) for optional specialist lenses.
