# Property sheet

One sheet per component. It records what the design says and what was actually checked, so that borders, shadows and effects are not lost between Figma and code. Used by `design-review` and `design-implementation`.

## Rows

One row for every layer that paints something, in every variant and state. Include hidden layers that appear in a state. Write "none" when a value is deliberately absent, so an omission is visible.

| Group | Check | Rules |
| --- | --- | --- |
| Colour | Fills, text, icons, gradients and stops, paint opacity, blend mode | [Theme bindings](../../../../DESIGN.md#compare-figma-bindings-with-the-active-theme) |
| Borders | Width per side, colour, radius per corner, inside or outside stroke, focus ring | [Theme bindings](../../../../DESIGN.md#compare-figma-bindings-with-the-active-theme) |
| Effects | Every drop and inner shadow in order, blur, backdrop blur, glow, masks, patterns | [Shadows](../../../../DESIGN.md#which-components-need-a-shadow), [effects](../../../../DESIGN.md#effects-in-figma), [recipes](../../../../DESIGN.md#effects-and-motion-variables) |
| Type | Family, size, weight, line height, letter spacing, case, mixed runs | [Tokens in code](../../../../DESIGN.md#tokens-and-effects-in-code) |
| Layout | Padding and gap per side, hug, fill or fixed, min and max size, clipping, wrapping | [Spacing conversions](../../../../DESIGN.md#spacing-conversions) |
| Behaviour | Hover, focus, pressed, selected, disabled, loading, empty, error, motion and reduced motion | [Interaction](../../../../DESIGN.md#verify-interaction-and-motion) |

## Columns

| Column                          | Meaning                                                 |
| ------------------------------- | ------------------------------------------------------- |
| Layer, variant, state, property | What is measured                                        |
| Figma value                     | Resolved value in the active mode, with units and alpha |
| Figma variable or style         | Name and alias chain, or "raw"                          |
| Repository token or recipe      | The token, utility or recipe that carries it            |
| Rendered value                  | Computed style in the browser                           |
| Result                          | See below                                               |

| Result        | Meaning                                       |
| ------------- | --------------------------------------------- |
| Match         | Figma and rendered values agree               |
| Differs       | They do not. Give the reason or the fix       |
| Missing token | No existing token or recipe carries the value |
| Raw in Figma  | The design uses an unbound value              |
| Not checked   | No evidence. Say why                          |

A Figma review leaves the two code columns empty and judges bindings. Implementation is not finished while any row is Differs without an accepted reason, or Not checked.

Read the values from the node data. A screenshot cannot show a variable name, a second shadow layer or a border that matches its background.
