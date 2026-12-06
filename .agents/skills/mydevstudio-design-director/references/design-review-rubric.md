# MyDevStudio design quality gate

Assess the same artifact twice: as a product designer and as a Figma library reviewer. A screenshot cannot prove bindings; node inspection cannot prove attractiveness. Mark criteria Not verified where evidence is unavailable. Use red/yellow/green as qualitative labels, not a fake numeric score. Use [execution modes](../workflows/execution-modes.md) for scope and proportional coverage.

## Creative and UX quality

| Criterion | Green: convincing proof | Red: blocker |
| --- | --- | --- |
| Concept and product fit | Content-driven, recognizable MyDevStudio identity appropriate for the surface | Generic interchangeable layout or concept that distracts from task |
| Hierarchy and legibility | Clear focal point, readable metadata, actions and supporting copy at actual size | Critical content clipped, hidden, unreadable or inaccessible |
| Composition and rhythm | Balanced whitespace, alignment, density, intentional asymmetry where useful | Chaotic structure, filler cards, overlapping content |
| Content realism and flexibility | Real fixtures, optional links, long/localized copy and empty content handled as applicable | Invented functionality, misleading placeholders, broken overrides |
| Responsive and interactive UX | Appropriate small-screen solution, visible state/focus, useful touch targets | Unreachable controls, overflowing layout, inaccessible interactions |
| Visual differentiation | Recognizable and restrained, suitable to the UI's purpose | Decoration obscures functionality or an unstyled wireframe is called complete |
| Baseline visual fidelity | Approved composition preserved or improved in matched views; alternatives labeled | Approved hierarchy, balance or identity lost merely to simplify structure |
| Premium finishing | Relevant backgrounds, depth, typography and states deliberately evaluated; effects omitted where unnecessary | Missing essential surface hierarchy or blanket effects obscure content |
| Motion decision | Purposeful movement or justified no-motion; prototype and runtime claims separate | Fake animation verification or distracting/inaccessible motion |

## Native Figma craft and engineering handoff

| Criterion | Green: convincing proof | Red: blocker |
| --- | --- | --- |
| Native editability | Real editable text, layout, properties and assets | Editable request delivered as screenshot |
| Token and theme bindings | Semantic styles/variables, relevant modes inspected | Unrelated hardcoded palette or broken theme roles |
| Component integrity | Actual shared instances, meaningful props/variants, existing identities retained | Detached copies claimed to be reusable instances |
| Dependency safety | Scoped changes, affected consumers checked, approved consumers protected, rollback path where needed | Unapproved global master/token change or irreversible replacement |
| Layout resilience | Auto Layout/constraints support actual sizes and copy lengths | Broken or overlapping frames at required widths |
| State and variant accuracy | Necessary source-supported states represented truthfully | Missing essential state or invented shipped behavior |
| Traceability | Actual node links, source/fixture mapping where relevant, verification gaps reported | Invented URLs, unverified Code Connect, edits to preserved references |

## Decision rules

- **Red:** blocking defect in agreed scope; repair if authorized or report unresolved. **Yellow:** concrete improvement with impact; do not endlessly repaint. **Green:** verified strength. **Not verified:** no evidence. Separate personal taste from observed issues.
- **Keep unchanged** is valid when the existing design is clear, polished and appropriate. Never invent work to meet a change quota. A simple control does not need decorative differentiation.
- For visual changes compare matched baseline and after screenshots using [premium finishing](../workflows/premium-finishing-pass.md). Preserve earlier approved composition and source parity separately. Do not equate structure with visual quality.
- Use Services for craftsmanship and responsive rigor, not as the only visual template. Select art-direction references from [library map](figma-library-map.md) appropriate to the content.
- Static Figma does not prove runtime keyboard, carousel, disclosure or motion behavior. Use real React/Storybook evidence when in scope.

## Adversarial review prompts

Could the design belong to any generic SaaS? Does hierarchy work with effects off? Can a user find the key action quickly? Does the longest relevant text fit? Is this a real linked component and are its properties usable? Does mobile preserve information and controls? Will changing the master affect approved designs? Did you verify or infer? Would the user prefer the new version to the approved one?

## Non-regression hard stop

A structurally better but visually poorer design is not complete. Mark Visual FIX, stop propagation, preserve baseline and candidate, identify the exact degradation (rail position, tiny metadata, loss of contained hierarchy, dead space, mobile compression), and recover only scoped changes when safe. Do not globally restore a file or claim improvement without matched evidence.
