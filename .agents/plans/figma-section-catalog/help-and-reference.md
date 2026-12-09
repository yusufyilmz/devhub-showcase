# 03.07 · Help & Reference

[Figma category](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1158-6763) · [Prior Code Connect audit](../2026-12-09-section-code-connect-audit.md)

## Master inventory

The last column links each local Code Connect template to its Figma master. See the [Section Library plan](README.md) for verification and publication status.

### FAQ

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-4428) · `packages/ui/src/sections/help-and-reference/faq/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / FAQ](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=421-4919) | Variant set | [FAQSection.figma.ts](../../../packages/ui/src/sections/help-and-reference/faq/FAQSection.figma.ts) | Verified (5 snippets) |
| [MyDevStudio / Sections / FAQ / Item](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=356-13324) | Variant set | [FAQItem.figma.ts](../../../packages/ui/src/sections/help-and-reference/faq/FAQItem.figma.ts) | Verified (8 snippets) |

### How To

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-4429) · `packages/ui/src/sections/help-and-reference/how-to/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / How To](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=435-7854) | Variant set | [HowToSection.figma.ts](../../../packages/ui/src/sections/help-and-reference/how-to/HowToSection.figma.ts) | Verified (3 snippets) |
| [MyDevStudio / Sections / How To / Step](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=343-12453) | Variant set | [Step.figma.ts](../../../packages/ui/src/sections/help-and-reference/how-to/Step.figma.ts) | Verified (2 snippets) |

### Quickstart

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1161-1487) · `packages/ui/src/sections/help-and-reference/quickstart/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Quickstart](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=435-5601) | Variant set | [QuickstartSection.figma.ts](../../../packages/ui/src/sections/help-and-reference/quickstart/QuickstartSection.figma.ts) | Verified (3 snippets) |
| [MyDevStudio / Sections / Quickstart / Terminal step](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=359-16902) | Variant set | [TerminalStep.figma.ts](../../../packages/ui/src/sections/help-and-reference/quickstart/TerminalStep.figma.ts) | Verified (1 snippet) |

### Legal Text

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1161-1485) · `packages/ui/src/sections/help-and-reference/legal-text/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Legal Text](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=435-5518) | Variant set | [LegalTextSection.figma.ts](../../../packages/ui/src/sections/help-and-reference/legal-text/LegalTextSection.figma.ts) | Verified (3 snippets) |

### Table of Contents

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1161-1486) · `packages/ui/src/sections/help-and-reference/table-of-contents/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Table of Contents](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=435-5564) | Variant set | [TableOfContentsSection.figma.ts](../../../packages/ui/src/sections/help-and-reference/table-of-contents/TableOfContentsSection.figma.ts) | Verified (3 snippets) |
| [MyDevStudio / Sections / Table of Contents / Contents row](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=359-16766) | Variant set | [ContentsRow.figma.ts](../../../packages/ui/src/sections/help-and-reference/table-of-contents/ContentsRow.figma.ts) | Verified (3 snippets) |

## Execution checklist

- [ ] **C07.1** Implement the listed Figma masters in the family directories listed above. Compose the existing UI controls, preserve authored component names, content slots and interaction states, and keep public imports compatible.
- [ ] **C07.2** Add or update stories for the layouts, viewports and authored states. Compare the rendered React stories with the corresponding Figma variants and record the passing combinations.
- [x] **C07.3** Add each local Code Connect template against its Figma master. Both strict parsers and the source path and import checks passed.
- [ ] **C07.4** Validate the mappings with Figma and separately confirm the published snippets in Dev Mode. Record which master and variants were checked.
