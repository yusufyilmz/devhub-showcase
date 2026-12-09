# 03.13 · Jobs & Career

[Figma category](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1158-6769) · [Prior Code Connect audit](../2026-12-09-section-code-connect-audit.md)

## Master inventory

The last column links each local Code Connect template to its Figma master. See the [Section Library plan](README.md) for verification and publication status.

### Job Listings

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-859) · `packages/ui/src/sections/jobs-and-career/job-listings/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Public Job Listings](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1020-4515) | Variant set | [PublicJobListings.figma.ts](../../../packages/ui/src/sections/jobs-and-career/job-listings/job-listings/PublicJobListings.figma.ts) | Verified (4 snippets) |
| [MyDevStudio / Sections / Careers](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=435-7762) | Variant set | [CareersSection.figma.ts](../../../packages/ui/src/sections/jobs-and-career/job-listings/careers-section/CareersSection.figma.ts) | Verified (3 snippets) |
| [MyDevStudio / Sections / Careers / Role row](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=340-12782) | Variant set | [RoleRow.figma.ts](../../../packages/ui/src/sections/jobs-and-career/job-listings/careers-section/RoleRow.figma.ts) | Verified (12 snippets) |

### Job Tracker

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5953) · `packages/ui/src/sections/jobs-and-career/job-tracker/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Job Tracker](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1020-4452) | Variant set | [JobTracker.figma.ts](../../../packages/ui/src/sections/jobs-and-career/job-tracker/JobTracker.figma.ts) | Verified (2 snippets) |

### Role overview

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2234-1051) · `packages/ui/src/sections/jobs-and-career/role-overview/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Role overview](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2234-1059) | Variant set | [RoleOverview.figma.ts](../../../packages/ui/src/sections/jobs-and-career/role-overview/RoleOverview.figma.ts) | Verified (2 snippets) |

### Job Detail

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2354-5906) · `packages/ui/src/sections/jobs-and-career/job-detail/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Job Detail](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2354-5912) | Variant set | [JobDetail.figma.ts](../../../packages/ui/src/sections/jobs-and-career/job-detail/JobDetail.figma.ts) | Verified (2 snippets) |

## Execution checklist

- [ ] **C13.1** Implement the listed Figma masters in the family directories listed above. Compose the existing UI controls, preserve authored component names, content slots and interaction states, and keep public imports compatible.
- [ ] **C13.2** Add or update stories for the layouts, viewports and authored states. Compare the rendered React stories with the corresponding Figma variants and record the passing combinations.
- [x] **C13.3** Add each local Code Connect template against its Figma master. Both strict parsers and the source path and import checks passed.
- [ ] **C13.4** Validate the mappings with Figma and separately confirm the published snippets in Dev Mode. Record which master and variants were checked.
