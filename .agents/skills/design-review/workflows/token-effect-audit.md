# Token and effect audit

For one component, family, composition or category. Work in order. The rules are in [DESIGN.md](../../../../DESIGN.md); open the matching section at each step.

## Allowed scope

| Scope | Allowed work |
| --- | --- |
| Review only | Inspect and report. Capture evidence before proposing a change |
| Figma only | Edit the specified masters and eligible instances. Use code as a reference. This is the default for a review here |
| React only | Hand to design-implementation. Record design differences |
| Paired | Check the design and the running code separately. Change each side only within its scope |

## Steps

1. **Scope and reuse.** Record target, IDs, owner, allowed edits, exclusions and baseline, and check the design library for each visible part.
2. **Baseline.** Screenshots and exact layer values before any change.
3. **Theme bindings.** Colour, type, layout, corners and surface in every mode, including spacing conversions.
4. **Tokens in code.** What the code would use for each value, including extra theme values.
5. **Effects in Figma.** The whole stack, including raw effects without a style.
6. **Shadows.** One elevation per visible surface.
7. **Interaction and motion.** Verify hover, focus, pressed states, motion and reduced motion.
8. **Visual checks.** Themes, widths, density, shadow strength and intensity.
9. **Report.** Rescan the same layers and report before and after.

Finish with the design guide's execution checklist if it has one. Pilot one family with a nested surface before expanding, and review shared primitives before what uses them.
