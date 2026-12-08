# Native Figma craftsmanship for MyDevStudio

Inspired by the practical discipline of [elayadesign/figma-designer](https://github.com/elayadesign/ai-design-skills/blob/main/skills/figma-designer/SKILL.md) (MIT). This is an independently authored adaptation to MyDevStudio's existing system, not a replacement for it. Consult official Figma skills for APIs and permissions. [Execution modes](../workflows/execution-modes.md) controls scope and safeguards.

## 1. Audit before building

- Inspect current file's variable collections/modes, text/effect styles, components, sets, nested dependencies and library references. Use `get_libraries` and `search_design_system` in the order required by official tooling.
- Map current React component ownership and props to Figma candidates where source parity is relevant. Prefer an existing valid Card, Button, Icon or typography style over a duplicated master.
- Compare names/IDs rather than guessing that visually matching frames are real component instances. Do not detach existing instances.
- Record a tiny gap list: reuse / missing / cannot verify. Build only necessary scoped assets. Follow the [baseline and dependency gate](../workflows/execution-modes.md#baseline-and-dependency-gate); do not change unrelated consumers through a master or global variable.

## 2. Variables and styles, not cosmetic hardcodes

- Use existing semantic variables for surface, text, action, border, icon and state roles. Respect Light/Dark modes and palette/theming. Reuse variable aliases to primitives if present; never create a new universal 10-shade palette merely because a third-party skill suggests one.
- Bind layout gap, padding and corner radius to compatible numeric variables when supported. Do not invent replacements for values that the shipped design system already defines.
- Use actual Figma text styles for repeated type roles and existing font families; check fonts before editing text. Honor MyDevStudio's heading/eyebrow hierarchy, portfolio theme-specific typography and locale needs.
- Add a small, well-labelled Foundations specimen only when adding or reconciling tokens, or when requested. Its swatches and samples should bind to variables/styles so changes propagate. Preserve existing token documentation.
- Distinguish Figma tokens from React CSS/Tailwind semantic tokens. Maintain an explicit mapping when the names differ. A color that looks identical is not evidence that the binding is correct.

## 3. Responsive construction

- Prefer Figma Auto Layout for content flows and repeated cards/rows. Use frame resizing, wrapping, min/max-like constraints and sizing based on actual content. Effects and intentional layered artwork can use controlled absolute positioning.
- Use repo spacing/radius tokens; consistent nested radii are a useful optical heuristic, not a requirement to create impossible variables or override existing component designs.
- Test real widths from the Services specimen when applicable (1440, 768 and 375 px), including Copper Light + longer Turkish text when relevant. For controls and panels use actual authored dimensions, not arbitrary page widths. No clipped headings, hidden controls or unreadable carousels. Verify relevant minimum/dense/long-localized content.
- Preserve real renderer breakpoints; the historical Services grid collapsed at 700 px but verify current code before asserting that behavior. Do not force identical layouts on all widths.

## 4. Components, overrides and states

- Anything intentionally reused should be a component instance; create a missing component once, then reuse it. Keep masters outside review compositions and organize them in the file's existing library convention.
- For a specialized component, inspect the outermost component in its source as well as its visible children. CatalogItemCard, for example, renders a plain Card under its catalog content. Trace the visible surface to the Card master and confirm that it stretches when the catalog instance resizes. Keep catalog-specific content and state properties available to consumers.
- Inspect actual source variants/properties and create necessary combinations. Buttons typically need default/hover/pressed/focus/disabled if supported; inputs may additionally need filled/error. Do not blindly create 25 button variants per size or invent unimplemented states.
- Preserve text/boolean/instance-swap properties when available. Verify sample text and optional link overrides and nested component links with actual node data.
- Data-driven UI: review loading/empty/error/partial/success where meaningful. A static design is not a functioning interactive prototype.
- Use a coherent vector icon family already in the design. Import actual SVGs/instances when available; don't draw approximate glyphs from disconnected rectangles or type emoji as controls.

## 5. Accessibility and motion

- Check foreground/background contrast for each relevant theme; target WCAG AA 4.5:1 normal text, 3:1 large text, and 3:1 essential non-text UI where applicable. Evaluate the weakest contrast area of gradients, not only the darkest pixel.
- Show a clear focus treatment and don't rely on color alone for selected/disabled/error states. Prefer at least 44 x 44 px mobile targets when feasible, while keeping components consistent with product density.
- Use transitions to communicate change, reveal hierarchy and provide feedback. Reduced-motion mode must not lose necessary information. Test React/Storybook for actual behavior; Figma screenshots alone are insufficient.
- Don't enforce a third-party fixed bezier or ban gradients/italics unless MyDevStudio's actual design tokens and components require it.

## 6. File hygiene and proof

- Name major layers for their role (`Timeline / Card / Experience`, `Timeline / State / Empty`), not `Frame 427`. Avoid unnecessary wrapper frames and abandoned scratch layers.
- Keep original Services review/master and approved references untouched. Make pilot work easy to locate and compare against fixtures.
- After building inspect node types, component/instance IDs, bindings, modes, component property values and layout setup separately from pixel screenshots.
- Compare matched rendered specimens at normal scale for wrapping, padding, overlap, contrast and optical balance; fix problems and take one targeted recheck screenshot.
- Report only checks performed and deviations between native design and React behavior. No Code Connect claim without actual mapping verification.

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

```text
Component: [name]
Source: [repo path + exported symbol, when relevant]
Figma master: [file link + node ID]
Instances: [which review frames reference the master; impact]
Properties: [text, booleans, variants, optional links]
Variables: [surface/text/border/action + padding/gap/radius]
Modes checked: [light, dark, alternate palette]
Widths checked: [actual pixel values]
Known gaps: [none / explicit evidence]
```

## Audit bindings and nested dependencies

Inspect the rendered instance and trace its main component and nested swaps to the canonical owner. Compare exposed text, boolean, variant, slot and swap properties with actual bindings and overrides. Read resolved variable/style values under the target mode, including inherited modes and explicit overrides. Check semantic color and contrast, text roles, spacing, radius, effects and shared Lucide masters. Preserve template typography, authored artwork and fixed responsive geometry where intentional. When reporting binding coverage, count applicable family-owned properties separately from inherited instance properties and document exceptions. Repair the owning shared master first when approved, then check affected consumers with matched renders and native readback.
