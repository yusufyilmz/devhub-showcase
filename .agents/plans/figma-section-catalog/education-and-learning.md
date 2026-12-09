# 03.06 · Education & Learning

[Figma category](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1158-6762) · [Prior Code Connect audit](../2026-12-09-section-code-connect-audit.md)

## Master inventory

The last column links each local Code Connect template to its Figma master. See the [Section Library plan](README.md) for verification and publication status.

### Programs

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2013-879) · `packages/ui/src/sections/education-and-learning/programs/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Programs / Artwork](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2013-1006) | Variant set | [ProgramsArtwork.figma.ts](../../../packages/ui/src/sections/education-and-learning/programs/ProgramsArtwork.figma.ts) | Verified (6 snippets) |
| [MyDevStudio / Sections / Programs](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2013-1385) | Variant set | [ProgramsSection.figma.ts](../../../packages/ui/src/sections/education-and-learning/programs/ProgramsSection.figma.ts) | Verified (4 snippets) |

### Research & Teaching

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2012-987) · `packages/ui/src/sections/education-and-learning/research-and-teaching/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Research and teaching / Entry](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2012-989) | Component | [Entry.figma.ts](../../../packages/ui/src/sections/education-and-learning/research-and-teaching/Entry.figma.ts) | Verified (1 snippet) |
| [MyDevStudio / Sections / Research and teaching](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2012-1091) | Variant set | [ResearchAndTeaching.figma.ts](../../../packages/ui/src/sections/education-and-learning/research-and-teaching/ResearchAndTeaching.figma.ts) | Verified (4 snippets) |

## Execution checklist

- [ ] **C06.1** Implement the listed Figma masters in the family directories listed above. Compose the existing UI controls, preserve authored component names, content slots and interaction states, and keep public imports compatible.
- [ ] **C06.2** Add or update stories for the layouts, viewports and authored states. Compare the rendered React stories with the corresponding Figma variants and record the passing combinations.
- [x] **C06.3** Add each local Code Connect template against its Figma master. Both strict parsers and the source path and import checks passed.
- [ ] **C06.4** Validate the mappings with Figma and separately confirm the published snippets in Dev Mode. Record which master and variants were checked.
