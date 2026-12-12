# Planning

Use the [master UI audit](../../docs/designs/ui-token-effect-audit.md) with [UIV2-029](https://app.notion.com/p/43131f7bdb5681c899bdc722554e8e2a) (design) and [UIV2-030](https://app.notion.com/p/43131f7bdb56813b83f9d9fc2837925a) (React). Both are In review.

## December 12 checkpoint

The [Scheduling & Planning page](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1155-20897) has 16 product sets with 106 variants and one standalone [Board](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3890-7612). All 17 have distinct [local templates](../../packages/ui/src/planning). The [review frames](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2774-7074) are hidden examples. Filter the [family register](../../docs/designs/ui-migration-register.csv) by Planning for source, props, dependencies, motion, stories and remote evidence per family.

- The reviewed [EventCalendar](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=801-16789) set kept its six wide and compact variants. [DatePicker](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=240-4173) is a standalone Forms master. Ignore its residual agenda and footer properties. The [picker entry](../../packages/ui/src/forms/calendar/index.ts) preserves the Calendar API.
- [WeekSelector](../../packages/ui/src/planning/week-selector/WeekSelector.figma.ts) maps Viewport and Selected on [the parent](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1946-1491). [WeekDay](../../packages/ui/src/planning/week-selector/WeekDay.figma.ts) maps Size and Selected on [the child](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1946-963). The previous training imports remain supported.
- Apps / Fitness & Nutrition owns [IngredientEditor](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3082-7236), [Daily progress](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=452-9676), [Hydration](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=452-9684) and [Upcoming meal](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=452-9698). The editor remains legacy. The [examples](../../packages/ui/src/planning/PlanningReview.examples.tsx) compose the three summaries with host actions.
- [Events on this page](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=464-7846) is a review frame. [EventList](../../packages/ui/src/planning/agenda/EventList.tsx) renders public display fields in the [story](http://localhost:6006/?path=/story/ui-planning-agenda--events-on-this-page). Host integration, persistence and access remain app responsibilities.

Keep each family in one folder and story file. Agenda, Availability Schedule, Daily Schedule, Event Calendar, Week Selector and [Board](../../packages/ui/src/planning/board/BoardColumn.stories.tsx) include their own parts. Keep the cross-family interaction review separate. Original Trello imports still work. Board owns both compact mappings. Recheck moved source paths on the next authorized publication.

[Board](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2774-7072) now owns the former Trello card 618:26591 and column 618:26616 as compact variants. Compare the [compact list](http://localhost:6006/?path=/story/ui-planning-board-board-column--compact-column) with the standard list. The [pickup review](http://localhost:6006/?path=/story/ui-planning-review--board-pickup) uses 150ms ease-in-out and stops under reduced motion. The Figma moving card fades as a whole. React applies 60% to the surface and border only because full-card opacity failed text contrast. Review this difference before sign-off.

The [project board](http://localhost:6006/?path=/story/ui-planning-board-board-column--project-board) maps an optional heading and ordered columns. The 16 card variants include hover, shimmer, keyboard selection and checklist progress. The four comment states reuse compact Socials Comments. The [detailed card](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3811-95570) now includes two labels, an assignee, attachment and comment counts. The [Move panel](http://localhost:6006/?path=/story/ui-planning-board-board-column--move-open) expands from 260 × 223 to 260 × 406px in 150ms and skips the transition with reduced motion. The [18 column variants](http://localhost:6006/?path=/story/ui-planning-board-board-column--column-states) include creation with or without cards and a drop target. The composer uses the shared fast fade. The [interactive example](http://localhost:6006/?path=/story/ui-planning-board-board-column--interactive-board) owns drag events and in-memory state. Keyboard and touch alternatives preserve checklist state and focus.

## Review and publication

Use the [calendar checks](../../docs/testing/manual-testing.md#calendar-picker-and-schedule) and [interaction checks](../../docs/testing/manual-testing.md#ui-planning-interaction-and-theme-review). Full visual approval and screen-reader testing remain open. No app cutover.

The December 12 MCP recheck found older card and comment snippets and column references inside Board. The column set returned no direct map and the standalone Board returned only descendants. Local examples map visibility switches and counts, with the host supplying lists, assignees and checked values. The previous review found obsolete Calendar and training names and empty sample expressions in twelve pre-merge families. After explicit publication approval, recheck imports, hidden controls, empty expressions, Dev Mode and remote Storybook links. Local validation does not establish publication.

## Execution checklist

- [x] **P1.1** Match live IDs to local templates and trace the previous duplicate and missing targets.
- [x] **P1.2** Verify the parent and child property mappings and classify each fitness dependency.
- [x] **P2.1** Run the shared audit on the scheduling, board and fitness examples. Retest any affected consumers.
- [x] **P3.1** Attach measured results and local mapping checks to the owning tasks. Record remote evidence separately.

## Completion evidence

| Task | Verified evidence |
| --- | --- |
| P1.1 | 16 scheduling sets, standalone Board and one Forms picker mapped separately in the register. |
| P1.2 | All 14 weekday choices passed at 375px by touch and 1440px with Space. Four Fitness owners confirmed. |
| P2.1 | 106 unit tests and 113 stories across Planning, DatePicker and shared comments passed with no automated accessibility violations. Six calendar sizes matched in three themes. The 934 × 625px Board and all 38 variant sizes matched. The 27 Board stories passed overflow checks at 320, 375 and 1080px. Studio and UI Storybook built. |
| P3.1 | Updated UIV2-029 and UIV2-030 in place. The Code Connect dry run validated 18 templates. The CLI capped card previews at 500. Targeted runs covered all 16 card variants (138 distinct snippets overall), 18 column and four comment states, and both Board heading options with Backlog, Doing and Done in order. Remote review remains separate. |
