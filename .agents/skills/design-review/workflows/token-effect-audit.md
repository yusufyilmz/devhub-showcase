# Token and effect audit

For one component, family, composition or category. Work in order. The rules are in `DESIGN.md`; open each linked section at its step.

## Allowed scope

| Scope | Allowed work |
| --- | --- |
| Review only | Inspect and report. Capture evidence before proposing a change |
| Figma only | Edit the specified masters and eligible instances. Use code as a reference. This is the default for a review here |
| React only | Hand to design-implementation. Record design differences |
| Paired | Check the design and the running code separately. Change each side only within its scope |

## Steps

1. **Scope and reuse.** Record target, IDs, owner, allowed edits, exclusions and baseline, and check the Design Library for each visible part. [Scope and reuse](../../../../DESIGN.md#scope-and-reuse)
2. **Baseline.** Screenshots and exact layer values before any change. [Capture the baseline](../../../../DESIGN.md#capture-the-baseline)
3. **Theme bindings.** Colour, type, layout, corners and surface in every mode. [Compare bindings](../../../../DESIGN.md#compare-figma-bindings-with-the-active-theme), [spacing conversions](../../../../DESIGN.md#spacing-conversions)
4. **Tokens in code.** What the code would use for each value. [Tokens and effects in code](../../../../DESIGN.md#tokens-and-effects-in-code), [additional theme values](../../../../DESIGN.md#additional-theme-values)
5. **Effects in Figma.** The whole stack, including raw effects without a style. [Effects in Figma](../../../../DESIGN.md#effects-in-figma), [recipes](../../../../DESIGN.md#effects-and-motion-variables)
6. **Shadows.** One elevation per visible surface. [Which components need a shadow](../../../../DESIGN.md#which-components-need-a-shadow)
7. **Interaction and motion.** [Verify interaction](../../../../DESIGN.md#verify-interaction-and-motion)
8. **Visual checks.** Themes, widths, density, shadow strength and intensity. [Visual verification](../../../../DESIGN.md#visual-verification-and-checks)
9. **Report.** Rescan the same layers and report before and after. [Batch report](../../../../DESIGN.md#batch-report)

Finish with the [execution checklist](../../../../DESIGN.md#execution-checklist). Pilot one family with a nested surface before expanding, and review shared primitives before what uses them.
