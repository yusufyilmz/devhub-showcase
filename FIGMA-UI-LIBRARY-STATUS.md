# Current Figma design-library layout · verified 2026-12-05

## [MyDevStudio UI](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=116-794)

Reorganized in-place. The original source frames and native component sets were moved, not recreated. Existing node IDs, nested children, text styles and instances are retained.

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

**QA:** 8 top-level category groups, 51 named family containers, 83 source items retained, 59 native component sets, 344 native variants, 150 named/style-linked navigation labels, 0 overlaps, 0 clipped items. Background master 398:8978 still lives under original `13 · Masters / Background` frame 401:4743 inside the `Background` family container and still has its 8 variants. The Opus review board 398:8979 is grouped beside the master.

### Recommended interpretation

- Each category is a top-level Figma frame, each component family a named subframe/column, and each variant or review specimen is **stacked vertically within its own family**.
- The source elements retained their existing names and Figma node IDs; labels describe the original names.
- Four Sonnet app specimens (Calendar, Board list, Board, Card detail) are temporarily in `App specimens`, separate from reusable components; the `pages` Figma page exists but has not been overwritten.
- Do not move the Header/Footer page, Pages page, Components page, Icons page, Colors page or Trash archive as part of this layout.

## [Sections](https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=287-7464)

Already finished in the previous migration: 7 category groups, 59 section-family containers, 87 section boards, 37 native component sets, 177 variants; 0 overlaps/clips. All original IDs preserved.

## Next design work

Physical reorganization is done. Sonnet and Opus should **continue actual visual/design review and component-token parity**, not re-run the move. For page design, reference live production first, then existing Figma assets, then V12 mockups. Full site templates go into a future separate `Templates` Figma page.
