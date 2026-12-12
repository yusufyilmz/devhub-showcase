# Planning

Use the [master UI audit](../../docs/designs/ui-token-effect-audit.md) with [UIV2-029](https://app.notion.com/p/43131f7bdb5681c899bdc722554e8e2a) (design) and [UIV2-030](https://app.notion.com/p/43131f7bdb56813b83f9d9fc2837925a) (React). Both are In review.

## December 12 checkpoint

The [Planning page](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20897) has 16 product sets with 78 variants and five standalone components. Exclude the three [interaction review sets](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2774-7074). The [18 local templates](../../packages/ui/src/planning) cover 16 distinct IDs on this page. EventCalendar belongs to [Calendar](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=801-16789) on the Design Library page. Two training templates currently point at the same child.

| Priority | What to resolve |
| --- | --- |
| First | [TrainingWeekDay](../../packages/ui/src/planning/training-week-day/TrainingWeekDay.figma.ts) and [TrainingWeekSelector](../../packages/ui/src/planning/training-week-selector/TrainingWeekSelector.figma.ts) both target [Day](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1946-963) with Size and Selected axes. The parent [selector](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1946-1491) owns Viewport and Selected. Confirm the parent mapping and both viewport values before revising it. |
| Next | Determine reuse and ownership for [IngredientEditor](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3082-7236), [Daily progress](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=452-9676), [Hydration](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=452-9684) and [Upcoming meal](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=452-9698). Check app-specific versus reusable presentation before proposing mappings. |
| Then | Trace the three scheduling parts and seven daily/availability parts, board card, column and comments, Trello parts, training controls and their actual compositions. Preserve domain logic in the host. |

Reuse the [Calendar evidence](../../docs/designs/ui-migration-register.md#calendar--december-12). Replay [calendar views](http://localhost:6006/?path=/story/ui-planning-review--calendar-views), [board pickup and cancellation](http://localhost:6006/?path=/story/ui-planning-review--board-pickup) and [availability windows](http://localhost:6006/?path=/story/ui-planning-review--availability-windows). Check timezone labels, overlapping events, focus, keyboard reordering, touch alternatives, empty states, narrow layouts and reduced motion.

## Execution checklist

- [x] **P1.1** Match December 12 live IDs to local templates and record the duplicate target and five unmatched IDs.
- [ ] **P1.2** Verify the parent and child property mappings and classify each fitness dependency.
- [ ] **P2.1** Run the shared audit on the scheduling, board and fitness examples. Retest any affected consumers.
- [ ] **P3.1** Attach measured results and local mapping checks to the owning tasks. Record remote evidence separately.
