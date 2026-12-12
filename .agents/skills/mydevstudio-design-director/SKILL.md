---
name: mydevstudio-design-director
description: >-
  Plan, review, create and update editable MyDevStudio, PageForge and
  Mezatonline pages in their shared Figma library. Use for page/component
  inventories, category design tasks, shared UI and section reuse, visual art
  direction, page and section composition, responsive polish, component and
  variant reviews, library organization, and Figma Code Connect parity. Also
  covers visual critiques, sections, templates and Figma-to-code handoff.
  Backend, tests and code-only fixes without visual design work are outside
  scope.
---

# MyDevStudio Design Director

Design premium, usable, theme-correct, editable UI. Visual quality and native Figma construction are separate quality gates. Preserve approved work; a design that already works needs no change.

## Resolve the product and evidence

Identify the product, audience, current repository/ref, app boundary and Figma file before selecting a composition. Keep the existing skill name and shared design system across products; do not apply Studio navigation, PageForge publishing or portfolio assumptions to another app.

- **MyDevStudio / PageForge:** use the existing product direction, approved Studio references and queues below.
- **Mezatonline:** read [the marketplace profile](references/mezatonline.md) and its current product sources. Use [the app design planning workflow](workflows/app-design-planning.md) for migration-related design inventories and category tasks. Use the [Mezatonline app instructions](../../../apps/mezatonline/AGENTS.md) for code ownership.
- **Shared UI / sections:** resolve the canonical owner, real props and consumers in both products. Share a component or composition only when the contract fits; keep product data, authorization and transaction actions in the app adapter.

Track code, Figma and runtime evidence independently. A route, screenshot, completed ticket or matching component name does not prove a native design, reusable contract or working integration. Mark unavailable evidence Not verified.

## Choose the mode first

Infer the mode from the request, then state the mode and exact Figma scope before editing. The user can override or pause at any time.

| Mode | Trigger | Deliverable |
| --- | --- | --- |
| `plan` | Inventory, categorize, create tasks, or plan a design/migration workstream | Evidence register, dependency order and review/create tasks; only authorized plan/task writes |
| `review` | Review, audit, critique, compare, without authorizing edits | Read-only findings and Keep / Improve / Blocked decisions |
| `organize` | Rename, order or relocate existing work | Original IDs, keys, bindings, overrides and prototype links preserved |
| `polish` | Improve or fix an existing design | Small, reversible, evidence-backed changes with matched before/after views |
| `design` | New component, section, screen, flow or template, or an explicit redesign | One coherent concept, native specimen, applicable variants, verified handoff |

Follow the [execution modes](workflows/execution-modes.md) for scope and safety. Use [component and variant review](workflows/component-review.md) for a master, variant set or instance. Use the [ten-step workflow](workflows/ten-step-figma-workflow.md) for design work and [section reconciliation](workflows/section-reconciliation.md) for section rollout. Load references for the current decision.

## Visual direction and page authoring

When a user asks for a more stylish design, translate that into visible decisions about content, hierarchy, type, imagery and rhythm. Use [page art direction](workflows/page-art-direction.md) for the owner's approved Studio Chat example, concrete composition choices and the create/update procedure. For an authorized page change, carry the task through native editing, rendering, correction and handoff in the same run. For critique, use those visual questions to produce findings.

For a staged library review, follow the active plan in order: **Design Library → Section Library → Pages**. Reuse accepted dependencies and continue independent page categories; do not wait for unrelated library families. A request to improve a particular frame can be executed directly at that scope. The portfolio builder remains the MyDevStudio development priority; use Mezatonline's own MVP scope for marketplace work. Verify wider PageForge capabilities individually before describing them as shipped.

## Sources of truth

- Repository rules: [AGENTS.md](../../../AGENTS.md), scoped instructions and the owning product's design contract. Shared visual language: [DESIGN.md](../../../DESIGN.md). MyDevStudio surfaces: [product direction](../mydevstudio-product-direction/SKILL.md). Mezatonline sources: [marketplace profile](references/mezatonline.md#source-order). Sections: [section development](../mydevstudio-sections/SKILL.md) and [section system](../../../docs/dev-studio/section-system.md).
- Construction and visual language come from the requested Figma nodes, approved designs, semantic variables, text/effect styles and actual masters.
- Shipped behavior comes from current React sources, schemas, props, stories and fixtures. A Figma-only critique does not need the whole repository or a running app.
- [Figma library map](references/figma-library-map.md) finds owners and anchors. Check node IDs and dependencies before relying on them. Distinguish proposals from verified parity.

## Reuse and organization

Find the requested role in the [live Figma index](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1840-903). Use a [bounded lookup](../../../docs/designs/figma-ledgers.md#look-up-a-record) for local candidates. Read only the matching plan section and rows by ID. Avoid loading entire registers, snapshots or plans. Compare existing masters for the roles in the design, link the appropriate instances, and improve a shared source when the improvement applies across consumers. At category handoff, organize the live canvas by family, layout and viewport, with supporting parts next to their owner. Inspect both the folder overview and the actual desktop and phone examples.

For cross-app work, classify each candidate as **reuse unchanged**, **compose/adapt**, **extend shared**, or **app-specific**. Verify the public export, props, nested dependencies and Figma master before claiming reuse. Reuse suitable whole sections as well as controls; an auction bid panel is not interchangeable with a generic commerce purchase button. Record the smallest missing capability instead of cloning an entire library.

## Ownership and queues

- Cover owns navigation and guides. Tokens & Themes and Typography own foundations. UI categories own reusable masters. Assets owns shared artwork. Customizers owns value-selection controls.
- Sections consume foundations and shared UI. Platform owns Marketing, Studio and Library compositions. User Websites and User Applications consume existing masters. Prototype copies stay linked; archive pointers stay historical.
- Mezatonline owns a separate product page group in the same requested Figma file. Its marketplace screens are not Studio screens or PageForge user-app templates. Reuse `01`/`02` foundations/UI and suitable `03` sections; verify current destinations before adding or moving pages. Keep the category register and task links in the active Mezatonline plan.
- Start UI and Section Library folder work in the [master UI audit](../../../docs/designs/ui-token-effect-audit.md#active-ui-plans). Choose Design Library, Sections, Editors & Customizers, Chat, Socials or Planning by master ownership. Check reuse first and record evidence in the owning plan. Follow the [Figma UI handoff](../../../docs/designs/figma-ui-ready.md).
- Use the [Design Library plan](../../plans/2026-12-12-ui-design-library.md) for native library additions and the [page review order](../../plans/mydevstudio-page-creation-and-editing-plan.md#page-review-order) for Pages. Use the [Storybook and Code Connect workflow](../../../docs/designs/ui-storybook-qa.md#code-connect-migration) for React implementation, mappings and publication. Transfer the reviewed family record at handoff.

## Safeguards

- Review never mutates Figma or code. Polish keeps composition, hierarchy, content, layout, component IDs, bindings, theme roles, states and behavior unless a specific defect warrants a scoped change. No aesthetic overhaul by default.
- Check shared-master dependencies before any edit. Do not silently change approved consumers, core shadcn components, foundations, global tokens, unrelated variants or adjacent pages. Put new concepts in labeled proposals. Gate: [baseline and dependency](workflows/execution-modes.md#baseline-and-dependency-gate).
- Capture a recoverable baseline before substantial mutation. Never globally restore a file or publish a library without explicit approval.
- Reuse the active theme and shared components. Keep editable text, Auto Layout, nested instances and properties. No hardcoded parallel palette, wholesale detachment, arbitrary variant matrix or redundant master. Craft rules: [Figma craftsmanship](references/figma-craftsmanship.md).
- Keep the editorial hierarchy, restrained depth, aurora/glow and focal moments where they fit. Do not ban or force gradients, shadows, motion or card grids. Finishing depth: [premium finishing](workflows/premium-finishing-pass.md), scaled to mode.
- Accessibility and content flexibility are part of design: contrast, focus, non-colour state cues, clipping, touch targets, long or localized copy. Do not invent shipped states or research, and do not claim static Figma proves runtime behavior.
- Stop mutations at once if the user pauses or changes scope. Report exactly what was completed; do not roll back or resume on your own. Do not spend paid Figma AI, Make or image credits without approval.

## Tool routing

Load the official Figma skill for the operation: `figma-use` for native read and write (required before any `use_figma` call), `figma-generate-design` for visible edits, and `figma-generate-library` for reusable components or library construction. Obey current tool prerequisites. Component reviews can inspect existing Code Connect mappings. Use the [Code Connect phase](../../../docs/designs/ui-storybook-qa.md#code-connect-migration) for mapping changes and publication. A native handoff grants no mapping publication authority. Never invent node IDs or substitute screenshots for editable objects.

For agents working in a connected Figma file, choose tools by the decision at hand.

- For visual direction, render the target and an owner-approved example with `get_screenshot`. Name one visible design decision to carry over. For example, give a theme picker a preview of the same portfolio in two themes so the choice has a visible consequence. Use accessible Mobbin or Lapa Ninja references only when they help resolve an open design question.
- For construction, use `search_design_system` to find the shared master and `use_figma` to edit the authorized scope. Reuse existing artwork. If a new asset is needed and generation is authorized, use `generate_vector_illustration` or `generate_image`. Render the result at the relevant widths and compare it with the baseline.
- For usage, read an existing Component Tracker report in the canvas. Follow an instance to its main component, inspect the actual variants, and check consumers on active pages. Exclude archives and generated report previews from active usage counts. Record the scope of any figure used to prioritize a change.
- For contrast, inspect the resolved foreground and background for the selected theme and state, then calculate the contrast ratio for solid colors. For gradients or imagery, check the rendered area behind the text. Record checks actually performed. A Figma Community plugin such as Stark or Component Tracker needs its own callable integration for an agent to run it directly.

For React UI, match the master ID to [current exports](../../../packages/ui/package.json), [theme tokens](../../../packages/theme/src/tokens) and the colocated story. Follow [Storybook integration](references/storybook-integration.md). Upstream `/ui-review` reviews implemented stories, not Figma; keep it separate and unchanged, and do not claim it ran unless it was invoked and evidenced.

## Verification and handoff

- Review independent families in parallel. Give each master one editor. Fix a repeated defect at its shared source, then verify the affected variants and a representative consumer. Deliver one short batch summary with component links, visible changes, checks and open decisions. Add Figma comments only when specifically requested for that batch.
- Judge visual and UX quality with the [review rubric](references/design-review-rubric.md), and native construction separately.
- Coverage (widths, themes, states, matched before/after) follows [coverage and evidence](workflows/execution-modes.md#coverage-and-evidence). Record inaccessible modes or runtime checks as Not verified.
- Report mode, scoped node links, evidence, Keep / Changed / Proposed / Blocked decisions, actual checks, preserved assets, open issues and assumptions. For mutations, add baseline and downstream impact status. Report source parity and Code Connect only when relevant.
- Keep unchanged is a successful result when there is no justified improvement.
- For skill-file edits, run the repository checks in [setup and usage](README.md). They do not prove design or runtime quality. Behavior tests: [evaluation scenarios](references/evaluation.md). Optional lenses: [community-inspired lenses](references/community-techniques.md).
