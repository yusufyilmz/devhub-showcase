# Native Figma craftsmanship for MyDevStudio

Inspired by the practical discipline of [elayadesign/figma-designer](https://github.com/elayadesign/ai-design-skills/blob/main/skills/figma-designer/SKILL.md) (MIT). This is an independently authored adaptation to **MyDevStudio's existing system**, not a replacement for it. Always consult the official Figma plugin skills for exact APIs and permissions.

## 1. Audit before building

- Inspect current file's **variable collections/modes**, text/effect styles, components, component sets, nested dependencies and library references. Use `search_design_system`/`get_libraries` in the order required by official tooling when available.
- Map current React component ownership and props to Figma candidates. Prefer an existing valid Card, Button, Icon or typography style over a duplicated master.
- Compare names/IDs rather than guessing that visually matching frames are real component instances. Do not detach existing instances.
- Make a tiny gap list: **reuse / missing / cannot verify**. Build only missing foundations essential to the requested pilot.

## 2. Variables and styles, not cosmetic hardcodes

- Use the Figma library's existing semantic color variables for surface, text, action, border, icon and state roles. Respect Light/Dark modes and palette/theming. Reuse variable aliases to primitives if the library already has them; **do not create a new universal 10-shade palette** just because a third-party skill suggests one.
- Bind layout **gap, padding and corner radius** to available compatible numeric variables when supported. Do not invent replacements for values that the shipped design system already defines.
- Use actual Figma text styles for repeated type roles and existing font families; check fonts before editing text. Honor MyDevStudio's heading/eyebrow hierarchy, portfolio theme-specific typography and locale needs.
- Add a small, well-labelled **Foundations specimen** only when adding or reconciling tokens, or when requested. Its swatches and samples should bind to variables/styles so changes propagate. Preserve existing token documentation rather than regenerating it.
- Distinguish **Figma tokens** from **React CSS/Tailwind semantic tokens**. Maintain an explicit mapping when the names differ. A color that looks identical is not evidence that the binding is correct.

## 3. Responsive construction

- Prefer Figma **Auto Layout** for content flows and repeated cards/rows. Use frame resizing, wrapping, min/max-like constraints and sizing based on actual content. Effects and intentional layered artwork can use controlled absolute positioning.
- Use the repo's spacing/radius tokens; consistent nested radii are a useful **optical heuristic**, not a requirement to create impossible variables or override existing component designs.
- Test real widths from the Services specimen when applicable: **1440, 768 and 375 px**; include the existing **375 px Copper Light + longer Turkish text** specimen when relevant. If the task specifies different widths, respect the task.
- No clipped headings, hidden controls or unreadable carousels. Verify minimum viable content, dense content and long localized strings.
- Don't force the same layout on all widths. Preserve the renderer's real responsive breakpoints (for Services, the grid collapsed at 700 px in the earlier pilot, but verify current code before asserting that behavior).

## 4. Components, overrides and states

- Anything intentionally reused should be a component instance; create a missing component once, then reuse it. Keep masters outside review compositions and organize them in the file's existing library convention.
- For each requested component, inspect actual source variants/properties and create the **necessary** combinations. Buttons typically need default/hover/pressed/focus/disabled if supported; inputs may additionally need filled/error. Do **not** blindly create 25 button variants per size or invent unimplemented states.
- Preserve text/boolean/instance-swap properties when available. Verify a sample text override, authored optional link override, and nested component instance links with actual node data.
- Data-driven UI: review loading/empty/error/partial/success where meaningful. Do not call a static design a functioning interactive prototype.
- Use a coherent vector icon family already in the design. Import actual SVGs/instances when available; don't draw approximate glyphs from disconnected rectangles or type emoji as controls.

## 5. Accessibility and motion

- Check foreground/background contrast for each theme; target WCAG AA **4.5:1 normal text** and **3:1 large text**, plus **3:1 for essential non-text UI** where applicable. Evaluate the weakest contrast area of gradients, not only the darkest pixel.
- Show a clear focus treatment and don't rely on color alone for selected/disabled/error states. Prefer at least **44 × 44 px** mobile targets when feasible, while keeping components usable and consistent with product density.
- Use transitions to communicate change, reveal hierarchy and provide feedback. Reduced-motion mode must not lose necessary information. For actual interaction compliance, test React/Storybook; Figma screenshots alone are insufficient.
- Don't enforce a third-party fixed bezier or ban gradients/italics unless MyDevStudio's actual design tokens and components require it.

## 6. File hygiene and proof

- Name major layers for their role (`Timeline / Card / Experience`, `Timeline / State / Empty`), not `Frame 427`. Avoid unnecessary wrapper frames and abandoned scratch layers.
- Keep the original Services review/master untouched. Make pilot work easy to locate and compare against source fixtures.
- After building: inspect **node types**, component/instance IDs, bindings, modes, component property values and layout setup **separately** from pixel screenshots.
- Screenshot the final review at normal zoom and check text wrapping, padding, overlapping layers, contrast and optical balance; fix problems, then take one targeted recheck screenshot.
- Report only checks actually performed, and list deviations between native design and React behavior. No claim of Code Connect without an actual mapping verification.

## Conflicts explicitly resolved

| Imported figma-designer opinion | MyDevStudio rule |
| --- | --- |
| Always create `Core Colors` and `Color System` | Reuse existing Figma + code semantic foundations; extend only if necessary |
| No background gradients, no eyebrow labels | Aurora / backgrounds and mono eyebrows are part of the existing visual language |
| One typeface, strict type scale, no italics | Follow `DESIGN.md`, Inter/Geist Mono and portfolio theme-specific typography |
| Exactly 25 button variants per size | Cover actual source-defined props and interaction states; avoid variant explosion |
| Only specified icon families | Reuse the project's existing compatible icon system |
| Every frame must use Auto Layout | Auto Layout for content; intentional effects may use constrained layering |
| One rigid section layout | Preserve each section family's genuinely shipped renderer modes |
| Fixed gradient hero / fixed motion curve | Use actual theme, motion preferences and reduced-motion behavior |

## Structural check template

For each new component, record:

```text
Component: [name]
Source: [repo path + exported symbol]
Figma master: [file link + node ID]
Instances: [which review frames reference the master]
Properties: [text, booleans, variants, optional links]
Variables: [surface/text/border/action + padding/gap/radius]
Modes checked: [light, dark, alternate palette]
Widths checked: [actual pixel values]
Known gaps: [none / explicit evidence]
```
