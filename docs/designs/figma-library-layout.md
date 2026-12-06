# Figma library layout snapshot, 2026-12-05

The December 5 reorganization record reported the counts and node preservation below. For later observations and open coverage findings, see the [December 6 UI coverage audit](../../.agents/plans/2026-12-06-figma-ui-coverage-audit.md).

## [MyDevStudio UI](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=116-794)

The in-place move retained the original source frames, native component sets, node IDs, nested children, text styles, and instances.

| Category group            | Families | Original boards or masters |
| ------------------------- | -------: | -------------------------: |
| 00 · Guides & references  |        5 |                          8 |
| 01 · Buttons & actions    |        6 |                          8 |
| 02 · Cards & presentation |        4 |                          7 |
| 03 · Forms & fields       |       10 |                         17 |
| 04 · Menus & overlays     |        7 |                         11 |
| 05 · Feedback & status    |        8 |                         15 |
| 06 · Layout & surfaces    |        9 |                         13 |
| 07 · App specimens        |        2 |                          4 |
| **Total**                 |   **51** |                     **83** |

**QA:** 8 top-level category groups, 51 named family containers, 83 source items retained, 59 native component sets, 344 native variants, 150 named/style-linked navigation labels, 0 overlaps, 0 clipped items. Background master 398:8978 was recorded under the original `13 · Masters / Background` frame 401:4743 inside the `Background` family container with its 8 variants at the time. The Opus review board 398:8979 was grouped beside the master.

### Layout at the time

- Each category is a top-level Figma frame, each component family a named subframe/column, and each variant or review specimen is **stacked vertically within its own family**.
- The source elements retained their existing names and Figma node IDs; labels describe the original names.
- Four Sonnet app specimens (Calendar, Board list, Board, Card detail) were grouped in `App specimens`. The existing Pages area was preserved during the move.
- The move excluded Header/Footer, Pages, Components, Icons, Colors, and [Trash / Old Versions](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/MyDevStudio?node-id=371-14881).

## [Sections](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=287-7464)

The previous migration reported 7 category groups, 59 section-family containers, 87 section boards, 37 native component sets, 177 variants; 0 overlaps/clips. All original IDs preserved.

## Follow-up

Use the [section reconciliation plan](../../.agents/plans/2026-12-05-figma-library-reconciliation.md) for component and token parity and the [design index](README.md) for the later Templates page evidence. The relocation record covers organization and ID preservation. Design review, React parity, and publication have their own evidence.
