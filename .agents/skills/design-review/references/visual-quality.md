# Visual quality

Correct tokens and reused components do not make a design good. Judge it twice: as a product designer and as a library reviewer.

## Visual quality gate

1. Compare with one approved example of similar purpose, at actual size, with matching copy, theme, state and width. Check what draws the eye first, what comes next and whether the action stands out.
2. Fix hierarchy and composition first. Then consider shadows, gradients, borders, glow, blur, overlays and motion, using existing variables. Keep simple controls restrained.
3. Fix the owning master and its states. A polished example alone does not show that the master improved.
4. Record **Keep**, **Improve** or **Blocked**. Only Keep passes.

## Scorecard

| Criterion | Good | Blocking |
| --- | --- | --- |
| Product fit | Recognizably this product, driven by its content | Generic layout that fits any app |
| Hierarchy | Clear focal point, readable small text at actual size | Content clipped, hidden or unreadable |
| Composition | Balanced space, alignment and density | Chaotic structure or filler cards |
| Content | Real examples, long and translated copy, empty and missing values | Invented features or broken overrides |
| Small screens and states | Visible state and focus, usable touch targets | Unreachable controls or overflow |
| Finish | Depth, type and states considered, effects only where useful | Missing surface hierarchy or effects that hide content |
| Motion | Explains a change, or a reasoned "no motion" | Distracting, or claimed without playback |
| Fidelity | Approved composition kept or improved | Approved hierarchy lost to simplify structure |
| Editability | Real text, layout, properties and linked instances | Screenshot or detached copy passed as a component |

Ask before passing: does the hierarchy work with effects off, does the longest text fit, is this a real linked component, will changing the master affect approved screens, and would the owner prefer this to what was there before?

A version that is better built but looks worse is not done. Stop, keep both and name the exact loss.

## Measure legibility

1. Resolve real colours including overrides. Use WCAG relative luminance. A 4.49:1 result fails normal text.
2. Composite translucent layers over their backdrop in paint order.
3. Over gradients and images, measure the weakest area behind the text and report where it is.

Follow the [contrast targets](../../../../DESIGN.md#motion-and-interaction-language) and [screen acceptance checks](../../../../DESIGN.md#visual-acceptance-checklist).

## Exercise the control

Use pointer, touch and keyboard with overlays and glows on. Check that decoration does not intercept clicks, focus is visible and returns, disabled actions cannot run, selection and errors read without colour and drag has another way. Follow the [44px mobile preference](../../../../DESIGN.md#responsive-layout-and-density).

Check saved reactions, prototype playback and [running behaviour](../../../../DESIGN.md#verify-interaction-and-motion) as three separate claims.
