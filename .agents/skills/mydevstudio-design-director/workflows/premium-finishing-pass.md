# Mandatory premium finishing pass — preserve, elevate, verify

**When to run:** On every visual Figma section/screen build or revision, **after** confirming the composition and **before** calling the design visually complete or expanding to all variants. This is the required _finishing stage inside Step 2_ of [the ten-step workflow](ten-step-figma-workflow.md), revisited in Steps 3–5 and gated by Step 8. The review decision is mandatory; the presence of a gradient, shadow, or animation is **not** mandatory.

## Why this exists

MyDevStudio already has promising visual explorations. The user's feedback is that **Sonnet's composition is good, but some visual finishing (backgrounds, shadows, interactions, motion) is incomplete.** Subsequent technically sound Timeline masters had weaker composition than the older review. Do **not** equate component coverage or React parity with a finished design.

## Reference roles

The December 5 review favored Sonnet's composition, typographic hierarchy, surface depth, and mobile reflow. Opus supplied stronger React and Storybook traceability, renderer alternatives, and native handoff evidence. Use the first group as the art-direction benchmark and the second as the verification benchmark. Judge each specimen on its own evidence.

**Creative benchmarks:**

- [Projects premium finish (324:9042)](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=324-9042): featured-to-secondary hierarchy, original artwork, distinct crops, and coordinated viewports.
- Plan 5: [Careers](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=325-9194), [Dashboard](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=325-9324), [How To](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=325-9471), [Property](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=325-9596), [Social Links](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=325-9697), [Studies](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=325-9827), [Technical Skills](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=325-9921), [Work Experience](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=325-10020). Study the metrics, editorial media and date rails. Preserve the genuine component sets, color bindings and surface effects.

- [Projects + Blog proposals (284:8128)](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=284-8128): editorial hierarchy, asymmetric cards, palette, viewport-specific compositions. Fictional copy and imagery are _not_ canonical product data.
- [About + Team proposals (284:7881)](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=284-7881): visual storytelling, media/text balance, light/dark adaptation. Avoid blindly repeating the concentric-circle placeholder motifs.
- [Original Timeline review (187:1324)](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=187-1324): reference for timeline rail, meaningful section boundary, scanability and theme coverage.
- [Existing Timeline masters (306:7770)](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=306-7770): useful native variant/instance structure, **not automatically approved visual quality**.
- [Completed Services pilot (263:6086)](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=263-6086): craftsmanship and parity benchmark, not a generic visual template.

**Renderer and handoff benchmarks:** [Timeline review](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=311-8026), [Showcase](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=271-6433), [Heading](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=272-6438), and [Text](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=272-6444). Borrow the source mapping, breakpoints, locale checks, layout comparisons, and explicit drift notes. Match each family's visual finish to its purpose.

**Plan 5 repair checklist:** Bind named type styles that preserve the intended hierarchy. Inspect secondary text at 375 px in the actual frame and increase size or line height where necessary. Use the family's content to drive composition and surface choice. Reserve pale blue and three-column card treatments for sections where they serve a specific purpose. Confirm prototype connections separately from named state variants. Apply repairs in a separate review area when the original is an approved reference.

These are live references. Recheck the latest Figma file and do not assume past versions or screenshots reflect current content.

## Phase 0 — Baseline lock and permissions

1. Inspect the earlier design and the current draft at **matching width, content, theme and zoom**. If the task is a new family, select the closest reviewed benchmark and current source fixture instead.
2. Record **composition invariants**: grid/splits, ordering, alignment, focal point, approximate content widths, spacing rhythm and mobile hierarchy. This is the _composition lock_. Preserve those choices when the user has said the direction is good.
3. Record what is **unfinished** rather than treating the entire existing design as defective: background, shadow/elevation, borders, hover/focus, typography polish, transition spec, responsive behavior, content fidelity or bindings.
4. Label each proposed edit `polish`, `parity repair`, or `new concept`. If an edit would replace an approved layout with a different one, **do not silently make it**; produce a separate named proposal. Preserve the baseline frame and existing component IDs.
5. Do not buy/use Figma AI, Make, paid artwork or image generation without authorization.

**Output:** one-paragraph art direction, baseline Figma node, explicit keep/change list, baseline screenshot(s), known source-versus-proposal differences.

## Phase 1 — Premium surfaces and depth (mandatory inspection)

Check every existing surface and its neighbors. The goal is polished depth, **not maximum decoration**.

| Area | Inspect and refine | Guardrail |
| --- | --- | --- |
| Background | page/section container, meaningful separation, surface hierarchy, light/dark values | Preserve approved composition; avoid a flat empty canvas when a deliberate surface is needed |
| Gradients and glows | focal emphasis, delicate aurora or themed glow, contrast over every stop | Use only where the product identity benefits; don't add generic gradients to every card |
| Shadows/elevation | floating cards, overlays, hover affordances, border/shadow balance | Prefer existing Figma effect styles and code token behavior; avoid heavy default drop shadows |
| Borders/radii | legible bounds, consistent radius hierarchy, separators and card grouping | Bind to existing semantic roles; no invented parallel radius/token collection |
| Media treatment | masks, aspect ratios, overlays, crop, fallback and background contrast | Don't replace real assets with repeated placeholder shapes as a shortcut |

Reuse existing MyDevStudio variable collections, effect styles and shared components. If no suitable token exists, document the gap and add only a scoped token if authorized by current conventions. Test visually in both appearances and an applicable alternate palette.

## Phase 2 — Typography and editorial detail (mandatory inspection)

- Verify hierarchy at **actual rendered size**, not the tiny Figma canvas overview: title, deck, item heading, secondary copy, date/label and CTA.
- Fix awkward line wraps, excessive whitespace, illegible metadata, weak text contrast, inconsistent alignment and optical spacing. Ensure the visual is still strong with effects disabled.
- Keep long Turkish copy, missing media, dense examples and conditional content readable. Use existing text styles; binding a style must not cause approved typography to become generic.
- Check that primary/secondary affordances and interaction cues look intentional; no tiny decorative chips just to mimic generic SaaS.

## Phase 3 — Interaction finish and motion decision (mandatory decision; implementation conditional)

For source-supported or explicitly proposed interactions, specify:

| Element/state | Visible treatment | Transition / easing | Figma evidence | React parity |
| --- | --- | --- | --- | --- |
| Hover | e.g. elevation, border or subtle highlight if justified | actual shipped duration or labeled proposal | variant or prototype | verified / proposal / unavailable |
| Focus-visible | clear, accessible ring/outline | usually none | frame/variant | verified / proposal / unavailable |
| Pressed/selected | predictable feedback, not color alone | actual shipped duration or labeled proposal | state variant | verified / proposal / unavailable |
| Enter/exit or carousel | meaningful progression and reduced-motion behavior | duration/easing/interruption spec | prototype if in scope and tool supports it | verified / proposal / unavailable |

**Don't invent shipped animations.** Figma static frames cannot demonstrate CSS transitions, Framer Motion, scroll-snap, runtime keyboard behavior or reduced-motion support. When prototype motion is unsupported or irrelevant, document the intention and state `Not prototyped`. A deliberately static section can pass if `No motion` is a reasoned decision. Avoid aimless floating, bobbing, blanket fade-in or cinematic camera rigs on utility sections.

## Phase 4 — Reuse and construction without flattening the visual idea

After the composed specimen passes the visual checks, ensure the composition can be expressed with **real editable Figma components**, semantic variables, text/component properties, Auto Layout and linked nested instances. Reuse shared instances even during exploration when possible; the ordering here is about _decision-making_, not permission to build unstructured screenshots first.

When a layout has to change to meet Figma/component constraints, **reinspect its rendered appearance against the approved baseline**. Do not simplify an asymmetric editorial design to a generic grid merely because a component set is easier to build. Keep proposal-only enhancement separate from source-faithful React specimens.

## Phase 5 — Non-regression visual comparison: PASS required

Capture before-and-after views at matched viewport, content, theme and crop, including: desktop **1440**, intermediate **768**, mobile **375**, light/dark and appropriate alternate palette/long Turkish copy. If the original review uses different calibrated insets, normalize the actual visible content area and label any mismatch; don't pretend mismatched crops are a fair comparison.

Assess:

1. **Composition retention:** important spatial relationships, intentional asymmetry, hierarchy and focal point remain at least as strong as the prior direction.
2. **Premium finish:** surfaces, depth, typography and affordances look deliberate. `None` for shadows or gradients can be correct if justified, but **the finishing review itself cannot be skipped**.
3. **Content clarity and accessibility:** ordinary-size mobile text remains legible; contrast and touch targets are credible; no severe overflow or clipping.
4. **Responsive integrity:** mobile is composed for mobile, not a scaled-down desktop/overly narrow inset with avoidable line wrapping.
5. **Motion truthfulness:** interactive states and timing are linked to actual source or explicitly labeled design proposals.
6. **Structure:** native editability, bindings and linked instances pass their independent review **without visual regressions**.

**Hard stop:** If the new version is visibly worse than the previous approved direction, mark `FIX` and do not mark the family `Verified`, move to the next family, or claim visual success. Restore/retain the previous design, or offer the stronger option and specific revision notes. This rule applies even if variants and token bindings pass perfectly.

**Output template:**

```text
Baseline: [approved review / Sonnet proposal node + source/fixture]
Composition lock: [must preserve]
Finishing deltas: [background, elevation/shadows, borders, type, states, motion]
Before/after: [Figma node links or screenshot references, matched width/theme]
Visual verdict: PASS / FIX / BLOCKED — [specific reasons]
Native construction verdict: PASS / FIX / BLOCKED — [separate evidence]
React parity: Shipped / Proposal / Not verified — [source]
Remaining gaps: [specific, bounded issues]
```

A screenshot is not evidence that an effect style is bound; a reusable component is not proof of good visual design; and a written motion spec is not proof of an implemented prototype.
