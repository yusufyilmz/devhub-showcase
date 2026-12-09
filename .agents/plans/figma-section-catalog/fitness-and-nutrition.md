# 03.12 · Fitness & Nutrition

[Figma category](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1158-6768) · [Prior Code Connect audit](../2026-12-09-section-code-connect-audit.md)

## Master inventory

The last column links each local Code Connect template to its Figma master. See the [Section Library plan](README.md) for verification and publication status.

### Fitness Metrics

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5923) · `packages/ui/src/sections/fitness-and-nutrition/fitness-metrics/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Fitness Metrics](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1020-4068) | Variant set | [FitnessMetrics.figma.ts](../../../packages/ui/src/sections/fitness-and-nutrition/fitness-metrics/FitnessMetrics.figma.ts) | Verified (4 snippets) |

### Fitness Agenda

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5925) · `packages/ui/src/sections/fitness-and-nutrition/fitness-agenda/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Fitness Agenda](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1020-4129) | Variant set | [FitnessAgenda.figma.ts](../../../packages/ui/src/sections/fitness-and-nutrition/fitness-agenda/FitnessAgenda.figma.ts) | Verified (4 snippets) |

### Fitness Week

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5927) · `packages/ui/src/sections/fitness-and-nutrition/fitness-week/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Fitness Week](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1020-4183) | Variant set | [FitnessWeek.figma.ts](../../../packages/ui/src/sections/fitness-and-nutrition/fitness-week/FitnessWeek.figma.ts) | Verified (4 snippets) |

### Workout

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5926) · `packages/ui/src/sections/fitness-and-nutrition/workout/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Workout](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1020-4254) | Variant set | [Workout.figma.ts](../../../packages/ui/src/sections/fitness-and-nutrition/workout/Workout.figma.ts) | Verified (10 snippets) |
| [MyDevStudio / Sections / Workout / Set log row](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1959-1002) | Component | [SetLogRow.figma.ts](../../../packages/ui/src/sections/fitness-and-nutrition/workout/SetLogRow.figma.ts) | Verified (1 snippet) |
| [MyDevStudio / Sections / Workout / Set detail](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1959-1308) | Variant set | [SetDetail.figma.ts](../../../packages/ui/src/sections/fitness-and-nutrition/workout/SetDetail.figma.ts) | Verified (3 snippets) |

### Meal

[Figma family](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1163-5924) · `packages/ui/src/sections/fitness-and-nutrition/meal/`

| Figma master | Kind | Local Code Connect | Live React snippet |
| --- | --- | --- | --- |
| [MyDevStudio / Sections / Meal](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1020-4352) | Variant set | [Meal.figma.ts](../../../packages/ui/src/sections/fitness-and-nutrition/meal/Meal.figma.ts) | Verified (4 snippets) |

## Execution checklist

- [ ] **C12.1** Implement the listed Figma masters in the family directories listed above. Compose the existing UI controls, preserve authored component names, content slots and interaction states, and keep public imports compatible.
- [ ] **C12.2** Add or update stories for the layouts, viewports and authored states. Compare the rendered React stories with the corresponding Figma variants and record the passing combinations.
- [x] **C12.3** Add each local Code Connect template against its Figma master. Both strict parsers and the source path and import checks passed.
- [ ] **C12.4** Validate the mappings with Figma and separately confirm the published snippets in Dev Mode. Record which master and variants were checked.
