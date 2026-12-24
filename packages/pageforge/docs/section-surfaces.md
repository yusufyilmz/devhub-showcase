# PageForge section backgrounds and cards

[Section background settings](https://app.notion.com/p/43131f7bdb5681dba82ef70ae57a9dbf) and [card presentation](https://app.notion.com/p/43131f7bdb568169a680fd2b16901135) share the [version 2 presentation schema](../../types/src/page/pageforge/section-presentation.ts). The [Section Builder controls](../src/editor/section-builder/SurfaceFields.tsx) read the same options used for import, save and preview. Omitted fields inherit the applicable section, theme or component defaults.

## Background

For an image behind several sections, set the [row background in Page Builder](../README.md#build-a-full-width-hero). The row stores the site image in `backgroundAssetId`. Muted, tinted and gradient surfaces become translucent over that image. A transparent section inherits the text colors of the surface underneath. Its content can stay at reading width while the row fills the page.

The [composition renderer](../src/renderer/ComposedSection.tsx) sends decoration to SectionBackground. A section without decoration stays transparent and static. The foreground Cover has its own image, crop, alternative text and visibility. Hiding decoration leaves the Cover and readable content in place.

| [Shared Background](../../../public-packages/ui/src/layout/background/types.ts) | Saved under `document.background` |
| --- | --- |
| Fill and edges | `surface`, `radius`, `shadow`, `blur` |
| Surface effects | `composition`, `material`, `effect`, `lighting`, `borderEffect` |
| Artwork | `image` selects built-in artwork. `pattern` and `overlay` layer independently. |
| Gradient | Choose `gradient` or `customGradient`. A document containing both fails validation. |
| Custom gradient | `type` selects linear, radial, layered radial or spotlight preview. Use theme colors `from` and `to`, angle in degrees, percentage positions `x` and `y`, percentage `width` and `height`, `opacity` from 0 to 1 and `display`. |
| Grid, lines and dots | Use a preset or set `color` and `opacity`. Grids accept cell width, height and thickness. Lines accept angle, size and thickness. Dots accept size and radius. |
| Spotlight mask | Pick fixed or cursor tracking, or set `cursor`, `x`, `y` and `radius`. The mask reveals decorative artwork only. |
| Motion | `animation`, `reveal` and `parallax` use the shared motion settings and reduced motion behavior. |

[Motion backgrounds](../../../public-packages/ui/src/sections/preview/MotionBackground.tsx) use `motionMedia.kind` to select the bundled video or GIF. Set `motionMedia.assetId` for an optional site-owned poster. The visitor starts playback explicitly. Leaving the tab or reducing motion stops playback. A missing poster falls back to the bundled still. The player accepts no external animation URL.

**Show background** off retains the draft configuration while hiding all decoration. **Show gradient** off hides only the custom gradient. **Reset** removes the selected override. The editor keeps presets editable as values. Scroll progress, back-to-top and next-section navigation belong to the page host.

## Card

Cards and service items keep their original node IDs, text, bindings, media and actions. The [card adapter](../../../public-packages/ui/src/sections/preview/SurfaceCard.tsx) uses the [shared Card](../../../public-packages/ui/src/cards/card/types.ts) inside the existing group. It adds no section wrapper. A card can override brand, mode, font and font style locally.

| Card setting | Saved under `node.card` |
| --- | --- |
| Surface | `type` selects default, elevated, ghost, glass, gradient, outline or subtle. `appearance` independently selects default, header, muted, none or subtle. The shared Card resolves appearance over the surface color and border. |
| Decoration | `composition`, `material`, `effect`, `lighting`, `borderEffect`, `backdrop`, `pattern`, `spotlight`, `shimmer` |
| Accent | Choose an edge or off. `accentSize` sets thickness in pixels up to 32. `accentGradient` takes two theme colors. |
| Layout | `layout` selects stack, plain or custom. `fullWidth` and `allowOverflow` follow the shared Card. Group spacing stays independent. |
| Interaction | `interaction`, `hoverEffect`, `motion`, `motionDelay` in milliseconds |
| Visibility | `showDescription` also governs team and author text. `showBody` governs body copy, media and actions. Hidden bodies fall back to the heading and any visible description. |

Choose a single **Card content** mode. Omitting `presentation` preserves the original card children. An incompatible option for the selected kind fails validation.

| `presentation.kind` | Shared component and authored slots |
| --- | --- |
| `content` | CardContent supports stacked, split and overlay layouts, sizes from sm through xl, overlay strength, tone and treatment. `descriptionRole` can display the description as author or metadata. |
| `project` | CardProject displays one approved image when present. Its team line can use the description. Project links remain validated actions. Both framed layouts keep captions outside the crop. |
| `reveal` | RevealCard provides quiet, standard and rich styles and an optional expanded start. |
| `text` | CardTextReveal supports an optional expanded start and a keyboard-operated disclosure. |
| `tools` | CardTools displays unique external links. Internal, disabled, repeated or new-tab actions keep their original action row. |
| `hover` | HoverCard provides a default or wide preview with a button for keyboard and touch. The original content remains accessible when the preview closes. |

The editor uses typed slots. Arbitrary CSS, event handlers, React children, `asChild` and caller-supplied avatar URLs stay in the host. A project uses the existing media slot. Use a gallery for several images. No presentation introduces an asset reference or an unverified destination.

## Editing and verification

[Section commands](../src/document/sections/fields.ts) patch individual options within a layer or card mode. A different gradient type or presentation kind replaces its previous options. Selecting a named gradient clears the custom gradient and vice versa. Reset a nested group before setting a complete replacement of the same kind.

- [Schema coverage](../src/editor/section-builder/SurfaceFields.test.ts) checks public option types and JSON round trips. [Command tests](../src/document/sections/fields.test.ts) cover patches, replacements and reset.
- In local Storybook, try [background visibility](http://localhost:6006/?path=/story/section-builder-surfacefields--restore-background), [card controls](http://localhost:6006/?path=/story/section-builder-surfacefields--card-presentation) and [project media and team](http://localhost:6006/?path=/story/preview-surfacecard--project). Check captions at phone width, disclosure with Enter and hover dismissal with Escape.
- [Saved rendering tests](../src/renderer/SurfaceCard.test.tsx) check visibility and links. The [local database test](../../../apps/devstudio/supabase/tests/pageforge-builder.test.ts) verifies hidden card slots and image IDs on current and historical public reads. The existing release checks and same-site image approval still apply.
