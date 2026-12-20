# Visual quality and interaction checks

Use the checks relevant to the requested decision. A review leaves the target unchanged. For authorized polish, preserve the approved composition and state which detail already works. Recheck the highest-impact defect before extending a fix to other variants.

## Follow the reading order

Compare the target and approved reference at actual size with matching copy, assets, fonts, crop, state and theme. Identify what draws attention first, which decision comes next and whether the action remains reachable. Inspect the control in its real parent and the transition between adjacent sections.

- Check type hierarchy, line breaks, optical alignment, whitespace and the relationship between captions and media. Preserve deliberate asymmetry and authored image crops. Compare with an existing undecorated preview where possible. In an authorized edit, add an effect only when it clarifies depth, focus, state or the intended focal point. Keep passive wrappers flat and shadows outside masks. A legal notice may need only better type and line length.
- Use the [screen acceptance checks](../../../../DESIGN.md#visual-acceptance-checklist) for pages. For a component, inspect its narrowest supported container and both sides of its actual breakpoint. Try long Turkish copy, missing media, optional content removed, text scaling and 200% zoom. Inspect child bounds, clipped focus rings and the last item in scrollable rows.
- For example, if a timeline date clips on mobile, inspect the date column, wrapping and marker alignment. Preserve the desktop rail. Test a long date alongside the next entry before proposing a different layout.

## Measure legibility

Record the foreground, effective background, theme, mode, state, sample location and measured ratio. Follow the [project’s contrast targets](../../../../DESIGN.md#motion-and-interaction-language).

1. Resolve the actual colors, including local overrides. For opaque sRGB colors, calculate contrast from WCAG relative luminance using `(lighter + 0.05) / (darker + 0.05)`. Compare the unrounded result with the applicable target. A 4.49:1 result fails for normal text even if a display rounds it to 4.5:1.
2. For translucent surfaces, composite each layer over its backdrop in paint order. Include foreground opacity. For group opacity, blend modes or blur, verify the rendered result. Avoid sampling antialiased glyph edges.
3. For gradients, imagery and video, inspect the area behind the text or icon across crops and representative frames. Report the lowest measured contrast and where it occurs. If the underlying pixels are unavailable, mark the measurement **Not verified**.

## Exercise the control

Activate the visible control with a pointer and touch while masks, glows and overlays are enabled. Test the center, edges and nested actions. For example, a card’s decorative overlay can intercept its overflow menu. Confirm the menu opens once and the card does not navigate. Inspect stacking and pointer events on wrappers and pseudo-elements.

Measure the usable target, including padding. Follow the [44px mobile preference](../../../../DESIGN.md#responsive-layout-and-density). Tab forward and backward, activate with the expected keys, and check accessible names, visible focus, dismissal and focus return. Provide keyboard and touch alternatives to dragging. Verify that selection and errors remain understandable without color. Confirm disabled actions cannot run and required controls remain reachable without hover.

## Separate motion evidence

Prefer native reactions on the canonical component for supported interactions. If only a linked example can demonstrate the behavior, label the simulation and record the limitation. Verify the saved destination and timing, actual prototype playback and [runtime behavior](../../../../DESIGN.md#verify-interaction-and-motion) independently. Use motion only to explain a change. Check trigger, delay, easing and end state, interrupt a transition, stop loops when activity ends and try reduced motion. Essential status and focus must survive. Report untested behavior explicitly.
