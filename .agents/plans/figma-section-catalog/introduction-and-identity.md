# 03.02 · Introduction & Identity

[Figma category](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1158-6758) · [Prior Code Connect audit](../2026-12-09-section-code-connect-audit.md)

## Master inventory

The last column links each local Code Connect template to its Figma master. See the [Section Library plan](README.md) for verification and publication status.

### Hero

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-848) · `packages/ui/src/sections/introduction-and-identity/hero/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Hero](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=435-5309) | Variant set | [HeroSection.figma.ts](../../../packages/ui/src/sections/introduction-and-identity/hero/hero-section/HeroSection.figma.ts) | Verified (6 snippets) |
| [MyDevStudio / Sections / Hero / Layouts](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1022-5957) | Variant set | [HeroLayouts.figma.ts](../../../packages/ui/src/sections/introduction-and-identity/hero/HeroLayouts.figma.ts) | Verified (8 snippets) |
| [MyDevStudio / Sections / About Hero](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=435-5240) | Variant set | [AboutHeroSection.figma.ts](../../../packages/ui/src/sections/introduction-and-identity/hero/about-hero-section/AboutHeroSection.figma.ts) | Verified (3 snippets) |

### About

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-849) · `packages/ui/src/sections/introduction-and-identity/about/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / About](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=435-5272) | Variant set | [AboutSection.figma.ts](../../../packages/ui/src/sections/introduction-and-identity/about/about-section/AboutSection.figma.ts) | Verified (6 snippets) |
| [MyDevStudio / Portfolio sections / About Me](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=435-5626) | Variant set | [AboutMeSection.figma.ts](../../../packages/ui/src/sections/introduction-and-identity/about/about-me-section/AboutMeSection.figma.ts) | Verified (3 snippets) |

### Profile

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1161-1482) · `packages/ui/src/sections/introduction-and-identity/profile/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Profile](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=435-5374) | Variant set | [ProfileSection.figma.ts](../../../packages/ui/src/sections/introduction-and-identity/profile/ProfileSection.figma.ts) | Verified (3 snippets) |

### Team

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1161-1483) · `packages/ui/src/sections/introduction-and-identity/team/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Team](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=435-5420) | Variant set | [TeamSection.figma.ts](../../../packages/ui/src/sections/introduction-and-identity/team/TeamSection.figma.ts) | Verified (3 snippets) |
| [MyDevStudio / Sections / Team / Member portrait card](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=359-16620) | Variant set | [MemberPortraitCard.figma.ts](../../../packages/ui/src/sections/introduction-and-identity/team/MemberPortraitCard.figma.ts) | Verified (1 snippet) |
| [MyDevStudio / Sections / Team / Layouts](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1022-6244) | Variant set | [TeamLayouts.figma.ts](../../../packages/ui/src/sections/introduction-and-identity/team/TeamLayouts.figma.ts) | Verified (4 snippets) |

### Summary

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-1917) · `packages/ui/src/sections/introduction-and-identity/summary/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Portfolio sections / Summary](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=435-6360) | Variant set | [SummarySection.figma.ts](../../../packages/ui/src/sections/introduction-and-identity/summary/SummarySection.figma.ts) | Verified (3 snippets) |

## Execution checklist

- [ ] **C02.1** Implement the listed Figma masters in the family directories listed above. Compose the existing UI controls, preserve authored component names, content slots and interaction states, and keep public imports compatible.
- [ ] **C02.2** Add or update stories for the layouts, viewports and authored states. Compare the rendered React stories with the corresponding Figma variants and record the passing combinations.
- [x] **C02.3** Add each local Code Connect template against its Figma master. Both strict parsers and the source path and import checks passed.
- [ ] **C02.4** Validate the mappings with Figma and separately confirm the published snippets in Dev Mode. Record which master and variants were checked.
