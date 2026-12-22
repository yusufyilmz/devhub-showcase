# Create or redesign

Ten steps. Mark each PASS, FIX, BLOCKED or N/A with a reason, and scale them to the size of the work.

| Step | Do | Passes when |
| --- | --- | --- |
| 1. Component audit | Inventory variables, sets, instances and code props. List what to reuse | Owners and gaps are known |
| 2. Interface craft | Compare two directions, build one example at real size, run the [finishing pass](finishing-pass.md) | The example is editable and has no critical defect |
| 3. Tokens and colour | Bind fills, strokes, type, spacing, radius and effects to semantic roles | Bindings verified in Light and Dark |
| 4. States | Default, hover, focus, pressed, selected, disabled, loading, empty, error as they really apply | Each needed state exists and none is invented |
| 5. Motion | Decide keep, add, remove or none, with trigger, timing and reduced motion | Motion helps use, or is not needed |
| 6. Imagery (optional) | Editorial or marketing artwork, with approval, source and fallback | Usually N/A |
| 7. Camera movement (optional) | Tour path, timing and a static alternative | Usually N/A |
| 8. Critique | Compare with the baseline using the [scorecard](../references/visual-quality.md#scorecard) | No blocker and no visual regression |
| 9. Usability (complex flows) | Persona, decision, neutral tasks and success signals | Guide written, or N/A |
| 10. Handoff | Master links, props, variants, bindings, states, widths and the [property sheet](../references/property-sheet.md) | Another person can build it |

Lock an approved composition before changing it. Extend to more variants and widths only after the first example passes. Follow [what may change](../SKILL.md#what-may-change) and [Figma craft](../references/figma-craft.md). Storybook and Code Connect belong to [design-implementation](../../design-implementation/SKILL.md).
