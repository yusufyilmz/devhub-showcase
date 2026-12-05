# MyDevStudio design quality gate

Score the _same artifact twice_: first as a critical product designer, then as a Figma library reviewer. A screenshot cannot prove bindings; node inspection cannot prove attractiveness. Mark criteria **Not verified** when evidence is unavailable. Use red/yellow/green as qualitative labels, not a fake numeric quality score.

## Track 1 — Creative and UX quality

| Criterion | Green: convincing proof | Red: blocker |
| --- | --- | --- |
| **Concept and product fit** | Visual concept arises from user goal/content and fits MyDevStudio's premium visual identity | Generic interchangeable AI layout; the concept distracts from task |
| **Hierarchy and legibility** | One clear focal point; headings, metadata, actions and supporting copy scan quickly at actual viewport | Critical copy clipped, unreadable, missing or too low contrast |
| **Composition and rhythm** | Balanced whitespace, alignment, density, intentional asymmetry; feels designed, not randomly decorated | Chaotic structure, repetitive filler cards, overlapping content |
| **Content realism and flexibility** | Uses real fixtures; optional links/long Turkish copy/empty content are handled | Invented functionality, misleading placeholder copy, broken overrides |
| **Responsive and interactive UX** | Appropriate small-screen solution; visible focus/state; meaningful motion and reduced-motion behavior where tested | Unreachable controls, overflowing layout, inaccessible interactions |
| **Visual differentiation** | Recognizably MyDevStudio, with one memorable restrained detail specific to this content family | Flat generic dashboard or decorative effects obscuring functionality |
| **Baseline visual fidelity** | Original approved composition remains at least as appealing at matched viewport/content/theme; new concept is separately labeled | New version clearly loses approved hierarchy, layout balance or visual identity merely to make reuse easier |
| **Premium finishing** | Backgrounds, depth/shadow, gradient/overlay, borders, typography, and interaction treatments were reviewed and selectively applied; deliberate no-effect choices explained | Unstyled/plain specimen is declared finished with no surface/depth/interaction review, or blanket effects obscure content |
| **Motion decision** | Specific purposeful motion or explicitly justified no-motion; prototypes and runtime verification distinguished | Fake animation verification, inaccessible flashing/motion, decorative movement obscuring action |

## Track 2 — Native Figma craft and engineering handoff

| Criterion | Green: convincing proof | Red: blocker |
| --- | --- | --- |
| **Native editability** | Text is real text; design isn't a flattened image; content is overrideable | Requested editable asset delivered as raster/screenshot |
| **Token and theme bindings** | Semantic variables/styles bound; light, dark and alternate mode specimens tested | Hardcoded unrelated palette or unbound controls that break themes |
| **Component integrity** | Shared Card/Button and other dependencies are true instances; properties/variants work | Visual copies/detached assets claimed to be reused instances |
| **Layout resilience** | Auto Layout/constraints support actual required widths and copy lengths | Broken or overlapping frames at required widths |
| **State and variant accuracy** | Source-supported modes, hover/focus/disabled/loading/empty/error cases represented as applicable | Missing requested renderer layout or essential state |
| **Traceability** | Real node URLs, component/fixture mappings, known deviations and verification reported | Invented URLs, unverified Code Connect, edits to preserved Services master |

## Decision rules

1. Any **red** in the agreed scope blocks claiming the pilot is complete. Name the issue and repair it, or report as unresolved.
2. A **yellow** is an improvement: prioritize issues with highest impact on meaning, accessibility, composition or maintenance; do not endlessly repaint an otherwise passing design.
3. A **green** requires evidence: inspected frame at named width, node structure, source fixture or actual interaction test. Write **Not verified** if no evidence.
4. Apply the [premium finishing and non-regression procedure](../workflows/premium-finishing-pass.md). Compare matched screenshots against the **approved earlier composition**, not only against the finished Services pilot. The Sonnet Projects/Blog and About/Team proposals are art-direction references; the earlier Timeline review is the Timeline-specific baseline. Respect the separate source-parity track.
5. Use the finished Services pilot for comparison of **craft, component reuse and responsive rigor**, not for copying its exact Cards/Gallery layouts.
6. Visual QA should be done against real frames at the required sizes; compare rendered React only when accessible. Figma's static specimens do not prove keyboard, carousel or disclosure behavior.
7. Score each track independently; do not let an impressive visual conceal broken Figma structure or let a perfect token audit excuse an unattractive design.

## Adversarial review prompts

- Could this design belong to any generic SaaS? What specifically communicates this section's content?
- If all glows/gradients/motion were disabled, would the hierarchy still work?
- Can the user find the key information or action in three seconds?
- What happens with the longest realistic heading, optional link and empty data?
- Is this actually a reusable component instance bound to the design system, or just a visual copy?
- Does the mobile variant preserve content and controls rather than merely shrinking them?
- Did you **verify** this claim, or infer it from a screenshot?

## Non-regression gate (hard stop)

A section with excellent variable bindings but visually poorer composition than the approved earlier frame is **not complete**. Mark Visual `FIX`, preserve both versions, identify the exact degradation (e.g. Timeline rail at the edge, tiny metadata, loss of contained hierarchy, huge dead space, mobile compression), and improve before proceeding. No improvement is established without a matched before/after visual inspection.
