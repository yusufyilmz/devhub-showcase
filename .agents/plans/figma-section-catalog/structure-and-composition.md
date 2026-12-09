# 03.00 · Structure & Composition

[Figma category](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-843) · [Prior Code Connect audit](../2026-12-09-section-code-connect-audit.md)

## Master inventory

The last column links each local Code Connect template to its Figma master. See the [Section Library plan](README.md) for verification and publication status.

### Heading

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1161-1481) · `packages/ui/src/sections/structure-and-composition/heading/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Heading](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=435-5352) | Variant set | [HeadingSection.figma.ts](../../../packages/ui/src/sections/structure-and-composition/heading/HeadingSection.figma.ts) | Verified (3 snippets) |

### Rich Text

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1161-1484) · `packages/ui/src/sections/structure-and-composition/rich-text/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Text](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=435-5445) | Variant set | [TextSection.figma.ts](../../../packages/ui/src/sections/structure-and-composition/rich-text/TextSection.figma.ts) | Verified (6 snippets) |

### Accordion Section

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-4946) · `packages/ui/src/sections/structure-and-composition/accordion-section/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Accordion](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=435-8231) | Variant set | [AccordionSection.figma.ts](../../../packages/ui/src/sections/structure-and-composition/accordion-section/AccordionSection.figma.ts) | Verified (9 snippets) |
| [MyDevStudio / Sections / Accordion / Chapter row](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=604-6716) | Variant set | [ChapterRow.figma.ts](../../../packages/ui/src/sections/structure-and-composition/accordion-section/ChapterRow.figma.ts) | Verified (12 snippets) |
| [MyDevStudio / Sections / Accordion / Curriculum](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1022-9105) | Variant set | [Curriculum.figma.ts](../../../packages/ui/src/sections/structure-and-composition/accordion-section/Curriculum.figma.ts) | Verified (3 snippets) |

### Tabbed Section

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-4948) · `packages/ui/src/sections/structure-and-composition/tabbed-section/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Tabs](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=435-8295) | Variant set | [TabsSection.figma.ts](../../../packages/ui/src/sections/structure-and-composition/tabbed-section/TabsSection.figma.ts) | Verified (9 snippets) |

### Custom Content

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-4947) · `packages/ui/src/sections/structure-and-composition/custom-content/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Custom](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=435-8760) | Variant set | [CustomSection.figma.ts](../../../packages/ui/src/sections/structure-and-composition/custom-content/CustomSection.figma.ts) | Verified (6 snippets) |
| [MyDevStudio / Sections / Custom / List row](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=599-46375) | Component | [ListRow.figma.ts](../../../packages/ui/src/sections/structure-and-composition/custom-content/ListRow.figma.ts) | Verified (1 snippet) |

## Execution checklist

- [ ] **C00.1** Implement the listed Figma masters in the family directories listed above. Compose the existing UI controls, preserve authored component names, content slots and interaction states, and keep public imports compatible.
- [ ] **C00.2** Add or update stories for the layouts, viewports and authored states. Compare the rendered React stories with the corresponding Figma variants and record the passing combinations.
- [x] **C00.3** Add each local Code Connect template against its Figma master. Both strict parsers and the source path and import checks passed.
- [ ] **C00.4** Validate the mappings with Figma and separately confirm the published snippets in Dev Mode. Record which master and variants were checked.
