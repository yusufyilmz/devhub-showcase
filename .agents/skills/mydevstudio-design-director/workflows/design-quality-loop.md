# Design quality loop: creative direction + structural Figma QA

Run this for one requested surface **alongside [the mandatory ten-step workflow](ten-step-figma-workflow.md)**. For existing library work, start with [section reconciliation](section-reconciliation.md); use the [section pilot](figma-section-pilot.md) for one family. This workflow controls scope and iteration, not the Plugin API; official Figma skills own the API.

## Phase A — Inspect, no edits

1. Identify the **user's action** (what they accomplish), the **content hierarchy**, and the existing design/system source. Collect current variants, sample copy, theme modes and responsive constraints.
2. Inspect comparable work in the live product and native file. For section work, the completed Services pilot is the benchmark for **craft and thoroughness**; Sonnet [Projects/Blog](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=284-8128) and [About/Team](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=284-7881) proposals are **creative composition** references, and the original [Timeline review](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=187-1324) is the family-specific visual baseline. None of these are guaranteed shipped React parity.
3. Note inaccessible tools or unknowns now. Do not start a Figma mutation before the official Figma tool skills are loaded and edit permissions established.
4. Agree on the narrow requested inventory. One screen or section family is enough for a design pilot.

## Phase B — Creative exploration, low credit

For a net-new concept, describe two **meaningfully different** layouts in 2–3 sentences each (e.g. editorial timeline with date rail versus layered document stack). For a user-approved existing composition, **lock the baseline instead of presenting unrelated alternatives**. In either case evaluate content scanning, accessibility, mobile behavior and visual interest, preserve the focal moment, and record a keep/change list.

Ask only for a blocking design decision that truly cannot be resolved from the user's goal and current project. Otherwise choose a direction and proceed.

## Phase C — One native pilot

1. Inspect/reuse relevant variables, styles and masters. Add only missing scoped assets.
2. Compose a single high-quality representative specimen using real copy. Use Auto Layout and token bindings; place in a distinct pilot area.
3. Run the [mandatory premium finishing pass](premium-finishing-pass.md) before expanding to all variants: apply considered backgrounds, depth/effects, typography refinements and interaction-state/motion decisions. Capture matching before/after screenshots; fix clipping, weak contrast, generic styling and broken hierarchy.
4. Check Figma structure: text layers, nested component instances, properties, actual bindings and auto-layout semantics. **Pixel resemblance alone does not count.**

## Phase D — Coverage and critique

1. Expand to requested layout modes and necessary state variants after the initial composition passes. Respect native capabilities and shipped React behavior.
2. Test the requested device widths, relevant themes, English/long Turkish copy and stress cases. Inspect real frames, not inferred responsiveness.
3. Run [the rubric](../references/design-review-rubric.md) in two independent tracks: **creative/UX** and **Figma craftsmanship**. Include a **third required non-regression decision**: is the new visual at least as good as the approved baseline at matched widths/content/themes? Assign red/yellow/green per criterion with evidence.
4. Fix red blockers, then high-impact yellows. Reinspect affected frames; stop once acceptance criteria pass. Do not burn credits on unbounded iteration.

## Phase E — Handoff

Provide a compact evidence report:

```text
Design direction: [concept + reason]
Figma: [master and review links with actual node IDs]
Source: [React component, fixture/story and version]
Created: [frames, component sets, states]
Reused: [variables, styles, instances]
Coverage: [layouts, widths, themes, locales, states verified]
Visual baseline and before/after: [source nodes, matched width/theme, keep/change list]
Premium finish: [background/depth/typography/states/motion, deliberate omissions]
Non-regression: [PASS/FIX/BLOCKED with screenshot evidence]
Creative review: [red/yellow/green with evidence]
Structural review: [red/yellow/green with evidence]
Known discrepancies: [Figma vs React; what was not tested]
Code Connect: [verified / pending / out of scope]
Credits: [any paid generation actions, or none]
```

If no Figma access exists, hand off the design spec and say **no native edits or visual QA performed**. Do not fabricate node links.
