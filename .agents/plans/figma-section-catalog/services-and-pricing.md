# 03.01 · Services & Pricing

[Figma category](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1158-6757) · [Prior Code Connect audit](../2026-12-09-section-code-connect-audit.md)

## Master inventory

The last column links each local Code Connect template to its Figma master. See the [Section Library plan](README.md) for verification and publication status.

### Services

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-846) · `packages/ui/src/sections/services-and-pricing/services/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Services / Item](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=262-5874) | Variant set | [ServiceItem.figma.ts](../../../packages/ui/src/sections/services-and-pricing/services/ServiceItem.figma.ts) | Verified (4 snippets) |
| [MyDevStudio / Sections / Services](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=262-6256) | Variant set | [ServicesSection.figma.ts](../../../packages/ui/src/sections/services-and-pricing/services/ServicesSection.figma.ts) | Verified (10 snippets) |
| [MyDevStudio / Sections / Services / Layouts](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1022-8241) | Variant set | [ServicesLayouts.figma.ts](../../../packages/ui/src/sections/services-and-pricing/services/ServicesLayouts.figma.ts) | Verified (6 snippets) |

### Features

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-4951) · `packages/ui/src/sections/services-and-pricing/features/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Features](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=435-8347) | Variant set | [FeaturesSection.figma.ts](../../../packages/ui/src/sections/services-and-pricing/features/FeaturesSection.figma.ts) | Verified (6 snippets) |

### Pricing & Plans

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-847) · `packages/ui/src/sections/services-and-pricing/pricing-and-plans/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Pricing](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=421-5000) | Variant set | [PricingSection.figma.ts](../../../packages/ui/src/sections/services-and-pricing/pricing-and-plans/pricing-section/PricingSection.figma.ts) | Verified (4 snippets) |
| [MyDevStudio / Sections / Pricing / Price tier](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=374-8889) | Variant set | [PriceTier.figma.ts](../../../packages/ui/src/sections/services-and-pricing/pricing-and-plans/pricing-section/PriceTier.figma.ts) | Verified (2 snippets) |
| [MyDevStudio / Sections / Pricing / Layouts](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1022-9650) | Variant set | [PricingLayouts.figma.ts](../../../packages/ui/src/sections/services-and-pricing/pricing-and-plans/pricing-section/PricingLayouts.figma.ts) | Verified (8 snippets) |
| [MyDevStudio / Sections / Plans](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=435-7211) | Variant set | [PlansSection.figma.ts](../../../packages/ui/src/sections/services-and-pricing/pricing-and-plans/plans-section/PlansSection.figma.ts) | Verified (6 snippets) |
| [MyDevStudio / Sections / Plans / Offer comparison](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2354-1613) | Variant set | [OfferComparisonSection.figma.ts](../../../packages/ui/src/sections/services-and-pricing/pricing-and-plans/plans-section/OfferComparisonSection.figma.ts) | Verified (2 snippets) |

## Execution checklist

- [ ] **C01.1** Implement the listed Figma masters in the family directories listed above. Compose the existing UI controls, preserve authored component names, content slots and interaction states, and keep public imports compatible.
- [ ] **C01.2** Add or update stories for the layouts, viewports and authored states. Compare the rendered React stories with the corresponding Figma variants and record the passing combinations.
- [x] **C01.3** Add each local Code Connect template against its Figma master. Both strict parsers and the source path and import checks passed.
- [ ] **C01.4** Validate the mappings with Figma and separately confirm the published snippets in Dev Mode. Record which master and variants were checked.
