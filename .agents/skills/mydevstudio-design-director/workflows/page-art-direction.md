# Art direction for native Figma pages

Use this when a page or section feels generic, when updating an existing composition, or when creating a page. For a small UI family, apply the relevant visual lesson at its actual size. The [execution mode](execution-modes.md) determines whether to critique, edit in place, or build a proposal.

## Read the approved example as a designer

The owner selected [Studio Chat](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=676-19883) as an example of the visual quality they like. Open the [1280 px desktop](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=466-10136) and [390 px mobile](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=469-11471) renders when calibrating a page. The following observations explain why this particular composition works.

| Visible decision | What it accomplishes | How to apply the judgment elsewhere |
| --- | --- | --- |
| Fine orbit lines, a field of dots and a luminous icon occupy the space above the question. The background falls away behind the controls. | The eye enters at the assistant mark and travels toward the task. The prompt stays easy to read. | Choose a focal element that belongs to the subject. A designer's project crop or an engineer's product preview can provide that emphasis. |
| A small tracked mono label precedes a large two-line question. The accent builds toward “start?”. Supporting copy is short and quieter. | The reader recognizes the context, question and next action in order. | Choose the words that carry the page. Test their line breaks and relative scale in the actual frame. Use a label only if it adds context. |
| The composer and the three smaller starter cards share outer edges. A fine rule introduces the secondary choices. | Both paths are clear. The large writing surface reads as the primary action. | Set one alignment shared by the action and its supporting content. Use changes in scale, space or density to express priority. |
| On mobile the question stays prominent, the orbit is cropped, the composer spans the content width and the starter cards stack. | The same idea survives a different reading order and available space. | Decide what to crop, reflow or simplify at the narrow width. Keep the primary action easy to reach. |

Treat Studio Chat as a taste reference. Its cyan, orbits and centered hero belong to this screen. A printable CV can achieve the same care through type, alignment and page breaks. A minimalist template can earn Keep with a clear hierarchy and considered spacing.

## Choose a reference by the decision it supports

For reusable page sections, compare a relevant Once UI example with one owner-selected MyDevStudio page. About5 uses a mission, statistics, partners and product imagery for a community. A portfolio can tell its story through a work sample or process instead. Use real client content when available and editable illustrative content in library defaults. [Once UI About examples](https://docs.once-ui.com/blocks/about#About5) · [Site Structure](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1197-19060) · [Showcase](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1197-19056)

These samples capture the owner's visual preferences. Select the one closest to the user's task. Preserve each template's own type, palette and imagery.

| When the user needs to… | Reference and visual decision |
| --- | --- |
| Start a conversation | [Studio Assistant](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=676-19882) gives the question and composer priority, with three quieter starting points. |
| Compare many options | [Lead library](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1197-19678) gives each design a comparable preview area. Individual artwork and typography distinguish the choices. |
| Understand what just happened | [Publishing](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1197-19065) pairs a clear release outcome and URL with a large preview of the published site. |
| See the effect of an edit | In [Site Structure](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1197-19060), the Make it yours frame places a compact control rail beside the independently branded draft. |
| Explore examples | [Showcase](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1197-19056) varies the rhythm with wide features and paired cards. Distinct artwork carries the identities. |
| Choose how to start | [Create](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=545-16994) puts template fragments around the central prompt. The owner likes the direction and wants refinement. Check the priority of prompt, blank start and template selection before borrowing it. |
| Decide what to do next | [Dashboard & Site Management](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1196-57983) pairs site previews with a “Needs you” list on the sampled dashboard. The owner likes the direction and wants refinement. Check the leading action and whether the previews accurately represent their sites. |

## Trace the visible surface before matching it

Start with the exact route, trigger, open state, viewport and visible interaction. Follow the consuming view to its component, style imports, matching selectors and effective overrides. CSS can own the composition, sample artwork, focus treatment, breakpoints or motion. Read applicable media/container queries and theme attributes. Use a rendered comparison when available and identify source-only conclusions. Start with the [current UI catalog](../../../../packages/ui/CATALOG.md#component-index). For existing legacy consumers, check the [homepage orbit](../../../../packages/ui_old/src/sections/home-section/sites.css), [Studio Chat stylesheet](../../../../packages/ui_old/src/chat/studio-chat.css) or [Engineer page layout](../../../../packages/pageforge/src/editor/portfolio/engineer-page.css) when reviewing those consumers.

For example, the portfolio header opens a dialog for comparing visual samples. The standalone component named ThemeCustomizer also controls theme values, but its source renders selects alongside a component preview and optional generated code. Follow the visible interaction to the right owner before assigning a Figma gap. Check the visual, React and CSS evidence even if an inventory labels the owner non-visual.

## Create or update a page

1. **Identify the job and the content.** Name the reader, their first decision and the real content needed to make it. Inspect the target, its owner page, one approved reference and its reusable section/component masters. For an update, name one successful detail to retain and the precise place the composition breaks down. For a new page, find its intended location and check for an existing equivalent frame.
2. **Choose a composition.** Describe what the eye should see first, second and third. For a new direction, consider two arrangements in words and choose the one that best serves the content. For example, an Engineer portfolio could lead with a featured product and the engineer's contribution, or with a dated career timeline when experience is the stronger evidence. Pick from the actual fixture. State the type contrast, alignment, spacing rhythm and role of imagery that make the choice visible.
3. **Build the representative frame in Figma when creation or editing is requested.** Place a native frame in the owning page or update the target in place for scoped polish. Compose the page shell, header, primary section, supporting sections and next action from the approved masters relevant to this page. Apply the intended theme, set editable content and swaps, and configure Auto Layout and resizing around that content. Keep approved IDs and overrides. Put a materially different redesign in a labeled proposal alongside the baseline. Resolve missing shared pieces through the [library plan](../../../plans/2026-12-12-ui-design-library.md); page-specific arrangements can stay local.
4. **Look at the render before expanding.** At fit-to-frame, identify the first thing you see and the action or content it leads to. At authored size, inspect type, wrapping, image crops, borders, alignment and empty space. If all items have equal visual weight, choose which one deserves emphasis. If effects compete with content, reduce their reach. Make a specific correction and render again when the observation warrants it. For updates compare before and after at the same width, content, theme and state.
5. **Compose the narrow frame deliberately.** Decide how navigation, secondary actions, media crops and multi-column content adapt. Try the longest relevant heading and a missing optional field or asset. Inspect intermediate widths where the layout changes. Keep platform chrome and customer-selected template styling independently scoped.
6. **Hand off the actual result.** Return the editable page/frame links, the reference used, the visual decision, the widths and states rendered, and a separate native check of the linked masters, sizing and theme bindings. Record what you kept and any open issue in the existing evidence log. A creation task finishes with the native design and its verified links. A review-only task finishes with findings.

## Applying the same judgment at each library level

- **Component.** In a project card, compare the title, contribution, image and link at their real sizes. If the parent's layout makes every item equally prominent, address the section first. A text field with legible labels, clear focus and good spacing may already be finished.
- **Section.** Read the renderer with real items. For a work history, compare how readily the dates, roles and progression can be scanned. For Selected work, look for a project that merits a lead position and enough detail to explain the person's contribution. Check the transition into the next section.
- **Page.** Read the whole sequence at both widths. A strong hero can still lead to a repetitive page. Vary emphasis where the content changes purpose and keep repeated utilities consistent. Judge the design against its intended profession, theme and audience.
