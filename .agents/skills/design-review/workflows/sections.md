# Sections

Use for a new section, a large redesign or cleaning up the section library. Read the [section plan](../../../plans/2026-12-12-ui-sections.md), the [section contract](../../../../packages/pageforge/docs/section-contract.md) and the [renderer workflow](../../repo-sections/SKILL.md). Check which layouts and fields the schema, editor and renderer really support, and separate editable sections from examples and proposals.

## Pilot one section

Check frame, background, header, content, layout, footer and action slots on a real example and on a mixed page. Use breakpoints from this renderer and widths just above and below them.

| Specimen              | Check                                                            |
| --------------------- | ---------------------------------------------------------------- |
| 1440px, Light         | Focal point, width, hierarchy and transition to the next section |
| 768px, Dark           | Wrapping, gaps, layout change, contrast and focus                |
| 375px, Light          | Stacking, touch targets, scroll ends, crop and missing media     |
| Narrow, another brand | Long Turkish text and dates, links, errors and theme isolation   |

Expand only after the pilot passes visually and structurally.

## Clean up the library

1. Sort stable IDs into editable sections, built-in examples, shared support, layouts and proposals.
2. Inspect each master, its variants, nested masters, instances and baseline.
3. Fix archived dependencies at the owning master first, then move misplaced originals, then bindings, then replace hand-drawn controls with shared ones.
4. A fix at a shared owner needs matching checks on every affected section.
5. Record one row per family in the owning plan with decision, evidence and next action.
