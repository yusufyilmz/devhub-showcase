# Premium finishing pass: preserve, elevate, verify

Use for full design or substantial authorized visual polish, after choosing or locking the composition and before expanding variants. For lightweight polish, apply only the relevant finishing lenses; [execution modes](execution-modes.md) defines the proportional requirements. A finishing decision is required where relevant, not a gradient, shadow or animation on every element.

## Reference roles

Use the [library map](../references/figma-library-map.md) for verified pointers to prior MyDevStudio composition and construction examples. The earlier Projects/Blog and About/Team proposals are art-direction benchmarks, not verified shipped renderers. The Services pilot is a craft/parity benchmark, not a template to copy. Reinspect the live nodes; model names, old reviews and old screenshots are not automatic quality verdicts.

Additional art-direction references from the previous finishing pass:

- [Projects premium finish (324:9042)](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=324-9042): featured-to-secondary hierarchy, original artwork, distinct crops, coordinated viewports.
- Plan 5: [Careers](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=325-9194), [Dashboard](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=325-9324), [How To](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=325-9471), [Property](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=325-9596), [Social Links](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=325-9697), [Studies](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=325-9827), [Technical Skills](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=325-9921), [Work Experience](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=325-10020). Study metrics, editorial media and date rails; preserve genuine sets, bindings and effects.
- Renderer/handoff benchmarks: [Timeline](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=311-8026), [Showcase](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=271-6433), [Heading](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=272-6438), [Text](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=272-6444). Borrow source mapping, breakpoint/locale evidence and explicit drift notes; do not copy the same layout everywhere.

## 0. Composition lock

Follow the [baseline and dependency gate](execution-modes.md#baseline-and-dependency-gate) before edits. Capture comparable baseline views. Record the approved composition invariants (grid/splits, ordering, alignment, focal point, rhythm, content widths, responsive hierarchy). Identify only genuine unfinished details. Classify edits as polish, parity repair, or new concept. Keep alternative concepts separate; do not globally replace approved references or consume paid credits without permission.

## 1. Surfaces and depth

| Lens | Evaluate | Guardrail |
| --- | --- | --- |
| Background | separation, hierarchy, theme-aware surface roles | Keep effective existing backgrounds; no flat replacement or indiscriminate decoration. |
| Gradient/glow | focal emphasis, contrast across stops | Use only where product identity benefits. |
| Elevation | meaningful layer depth, overlays, border/shadow balance | Reuse existing effect styles; avoid heavy default shadows. |
| Borders/radii | legible bounds, separators, coherent hierarchy | Bind to available semantic variables. |
| Media | crops, masks, aspect ratios, overlays, fallbacks | Preserve real assets and content. |

Use existing variables and effect styles. Consider each relevant lens; retain good values when changing them adds no value. Do not create a parallel token collection. Inspect required themes.

## 2. Typography and editorial detail

Inspect actual-size headings, metadata, secondary text, actions, line lengths and wraps. Check optical alignment, density, whitespace, optional content, and long Turkish copy where applicable. Use existing type styles without flattening approved hierarchy into generic styling. Keep deliberate editorial asymmetry and focal moments; reserve repeated grids for content that benefits from them.

## 3. Interaction and motion

Review applicable hover, focus-visible, selected, pressed, disabled, loading, disclosure and error states. Use visible non-color cues, semantic colors and adequate touch targets. Document purposeful motion or a reasoned No motion decision. Separate native variants, Figma prototype and actual React behavior. Never infer implemented animation, keyboard behavior or reduced-motion support from a static image.

## 4. Native construction

Maintain editable text, real nested instances, semantic styles/bindings, Auto Layout and useful properties. Check actual library dependencies and existing consumers before changing a master. If technical refactoring changes the approved visual, recompare and reject the regression. Do not substitute generic card grids to simplify component architecture.

## 5. Non-regression visual comparison (required for visual edits)

Compare matched before/after content, theme, state, crop and actual dimensions. Use mode-specific [coverage](execution-modes.md#coverage-and-evidence), not arbitrary page widths for controls. For full pages/sections use actual desktop/tablet/mobile and relevant theme/localized stress specimens. Check composition retention, premium finish, content/contrast/touch clarity, responsive integrity, motion truthfulness and separate structural integrity.

If the original is already strong, retain it. If the new version is visibly worse, mark Visual FIX, stop propagation, and preserve/recover the original via the scoped recovery path. Never mark a family Verified merely because component structure improved. Do not restore an entire collaborative file without permission. See [review rubric](../references/design-review-rubric.md).

```text
Baseline: approved node + recoverable checkpoint if needed
Composition lock: must preserve
Finishing deltas: specific observed issues and changes (or Keep unchanged)
Before/after: matched links or screenshot evidence
Visual verdict: PASS / FIX / BLOCKED; reason
Native construction verdict: PASS / FIX / BLOCKED; separate evidence
React parity: Shipped / Proposal / Not verified
Downstream impact and remaining gaps: ...
```
