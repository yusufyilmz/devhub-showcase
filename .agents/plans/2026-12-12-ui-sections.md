# Sections · structure and templates

Use the [master UI audit](../../docs/designs/ui-token-effect-audit.md) for every category, including reused Design Library controls. Follow the [December 12 Section Builder contract](https://app.notion.com/p/43131f7bdb56816eb2f0f0e5da34cf52) and [existing board](https://app.notion.com/p/5cc31f7bdb56828d806b81a055a07fc1?v=43131f7bdb56813db715000ca2576752). Keep a single registry, renderer and editing path. Use the [Editors plan](2026-12-12-ui-editors.md) for the controls and the PFG-137 handoff.

## Current evidence

On December 12 the board showed **one Done, two In progress, one In review and 18 Not started**. [PFG-141](https://app.notion.com/p/43131f7bdb5681dc92bcf05b2512a3ba) closed native consolidation. [PFG-129](https://app.notion.com/p/43131f7bdb5681c78a73f301218117ed) and [PFG-142](https://app.notion.com/p/43131f7bdb5681a7be87f9815b316081) own active contract work. [PFG-136](https://app.notion.com/p/43131f7bdb5681a9892fd1156852de4f) covers the Studio design in review. A completed design and a working Storybook fixture each cover only their stated scope.

The live [Components / Sections](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=2135-843) page has 24 sets, 153 variants and 16 standalone components. The [12 structure entries](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3352-36044) include helpers and compatibility masters. The [28 template entries](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3352-36045) include artwork and row components. Inspect compositions without local sets too. The [nine local component folders](../../packages/ui/src/sections) have ten template targets, including background presets. Preserve `_Section content` and `SectionFrame` as separate identity checks.

| Native evidence carried forward from Notion | Implementation owner |
| --- | --- |
| Services 17, Features 6, Pricing & Plans 18 distinct compositions under the approved Platform Dark and Platform brand treatment. Count shared packages once. | [PFG-145](https://app.notion.com/p/43431f7bdb5681449653da28ac475409), [PFG-146](https://app.notion.com/p/43431f7bdb568134a879ed437476d017), [PFG-147](https://app.notion.com/p/43431f7bdb56816f9cbeddf47a379ff5) |
| Identity & Text totals 44 compositions across Hero, About and Team. | [PFG-148](https://app.notion.com/p/43431f7bdb5681dfa41cf656f24893cc) |
| Portfolio & Resume has 22 presets and 66 responsive examples across eight families. | [PFG-149](https://app.notion.com/p/43431f7bdb568197a5e3c979d5ef10de) |
| [Education & Learning](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3679-31677) has four presets at three widths. | [PFG-150](https://app.notion.com/p/43431f7bdb56817eac2cc31deebfea57) |

Review any changed source or placement first. Recheck Media & Editorial, Contact & Conversion, Help & Reference, Tasks, Commerce, Events, Trust, Fitness, Jobs and Assistant in their actual current locations. Carry forward verified static work such as Tasks and Jobs. Keep long labels, full weeks, private versus public job fields and new consumers in scope for integration.

## Implementation order

1. Start with the [composition contract](../../packages/types/src/page/pageforge/section-composition.ts) and [registry](../../packages/types/src/section/section-registry.ts). Preserve v1 IDs, serialized kinds, authored content, domain behaviour and imports. [PFG-130](https://app.notion.com/p/43131f7bdb56819caa4ed61b8ab2398b), [PFG-131](https://app.notion.com/p/43131f7bdb5681dba82ef70ae57a9dbf), [PFG-132](https://app.notion.com/p/43131f7bdb568169a680fd2b16901135) and [PFG-133](https://app.notion.com/p/43131f7bdb56813b8ca4c7200086d870) own the shell, background, Card contract and grouped content. [PFG-143](https://app.notion.com/p/43131f7bdb5681a3a982d2c1224708d1) owns reusable content extractions.
2. [PFG-144](https://app.notion.com/p/43431f7bdb5681af87a6fecbfc5a3376) integrates the shell, independent SectionBackground, optional MediaFigure or Cover, SectionHeading with actions, ordered SectionContent and groups, and optional SectionFooter. Keep SectionHeader compatible. Verify Stack, Row, Grid, Split, Masonry, Accordion, Tabs, rich text, links, media, video and gallery. Test layout, scoped appearance and motion independently.
3. Extend the [UIV2-024](https://app.notion.com/p/43131f7bdb5681be8f3bec2422dbf45f) Services fixture into the first actual template. Verify editing, serialization, save, reload, undo and preview versus public rendering on Services, Gallery and FAQ with [PFG-134](https://app.notion.com/p/43131f7bdb5681499af1ca0d35fca995), [PFG-135](https://app.notion.com/p/43131f7bdb56816ba281e311a8e63d3c), [PFG-137](https://app.notion.com/p/43131f7bdb56816a8467ea9cdb855ee5) and [PFG-138](https://app.notion.com/p/43131f7bdb56811e85f4faab92cecead). Compare old documents and stable identities at 1440, 768 and 375px.
4. Proceed by category with the same audit. Coordinate Mezatonline with [PFG-139](https://app.notion.com/p/43131f7bdb56810a9fe2c5f1d91b681a) and Page Builder with [PFG-140](https://app.notion.com/p/43131f7bdb56819c9864d7c460708728). Keep the existing SEC-CC coverage tasks separate from implementation and require approval for publication.

## Execution checklist

- [x] **P1.1** Confirm the [PFG-141](https://app.notion.com/p/43131f7bdb5681dc92bcf05b2512a3ba) receipt and current page boundaries. December 12 readback found 12 structure and 28 template entries.
- [ ] **P1.2** Verify [PFG-129](https://app.notion.com/p/43131f7bdb5681c78a73f301218117ed) and [PFG-142](https://app.notion.com/p/43131f7bdb5681a7be87f9815b316081) against existing documents, consumers and registered blocks.
- [ ] **P2.1** Pass the shared structure checks and [PFG-144](https://app.notion.com/p/43431f7bdb5681af87a6fecbfc5a3376) compatibility tests before the Services implementation.
- [ ] **P2.2** Verify the three authoring examples through persistence and public rendering, then record each remaining category separately.
- [ ] **P3.1** Reconcile remaining designs, runtime gaps and consumer handoffs on the existing board.
