import { describe, expect, it } from "vitest";

import { id } from "../../__mocks__/fixtures";
import {
  beginDividerDrag,
  createSectionLayout,
  previewDividerDrag,
  splitLayoutCell,
} from "./layout";
import { createSectionPreset } from "./presets";
import {
  constrainDividerDrag,
  defaultSectionSizeRules,
  layoutSizes,
  moveLayoutPlacement,
  sectionFits,
  sectionMinimumSize,
} from "./sizing";

const page = () =>
  createSectionLayout(
    [1, 3, 1].map((weight, i) => ({ id: id(i + 1), placementId: id(i + 10), weight })),
  );
function gallery() {
  let next = 100;
  return createSectionPreset({ images: [{ alt: "Table", assetId: id(60) }], kind: "gallery" }, () =>
    id(next++),
  );
}

describe("PageForge placement sizes", () => {
  it("moves an existing placement or swaps both only if they fit", () => {
    const layout = splitLayoutCell(page(), id(2), "columns", [id(4), id(5)]);
    const minimums = new Map([
      [id(10), { rows: 0.5, width: 15 }],
      [id(11), { rows: 1.5, width: 25 }],
    ]);
    const moved = moveLayoutPlacement(layout, id(4), id(5), minimums);
    expect(moved?.rows[1]?.split?.cells.map((c) => c.placementId)).toEqual([undefined, id(11)]);
    expect(moveLayoutPlacement(layout, id(4), id(1), minimums)).toBeNull();
    expect(moveLayoutPlacement(layout, id(1), id(4), minimums)).toBeNull();
    expect(moveLayoutPlacement(layout, id(5), id(1), minimums)).toBeNull();
    expect(moveLayoutPlacement(layout, id(4), id(4), minimums)).toBeNull();
    expect(moveLayoutPlacement(layout, id(4), id(2), minimums)).toBeNull();
    minimums.set(id(11), { rows: 1, width: 20 });
    const swapped = moveLayoutPlacement(layout, id(1), id(4), minimums);
    expect(swapped?.rows[0]?.placementId).toBe(id(11));
    expect(swapped?.rows[1]?.split?.cells[0]?.placementId).toBe(id(10));
    expect(layout.rows[0]?.placementId).toBe(id(10));
  });
  it("keeps enough space in an empty slot for a basic section", () => {
    const layout = createSectionLayout([
      { id: id(1), weight: 1 },
      { id: id(2), weight: 4 },
    ]);
    const start = { clientX: 0, clientY: 0 };
    const drag = beginDividerDrag(layout, { afterId: id(2), beforeId: id(1) }, start, 1000);
    const next = previewDividerDrag(constrainDividerDrag(drag, new Map()), {
      ...start,
      clientY: -1000,
    });
    expect(layoutSizes(next).get(id(1))?.rows).toBe(0.5);
  });
  it("uses page-relative row units and percentages through nested rows and columns", () => {
    const columns = splitLayoutCell(page(), id(2), "columns", [id(4), id(5)]);
    const layout = splitLayoutCell(columns, id(4), "rows", [id(6), id(7)]);
    const sizes = layoutSizes(layout);
    expect(sizes.get(id(1))).toEqual({ rows: 1, width: 100 });
    expect(sizes.get(id(4))).toEqual({ rows: 3, width: 50 });
    expect(sizes.get(id(6))).toEqual({ rows: 1.5, width: 50 });
    expect(layoutSizes(createSectionLayout([{ id: id(8), weight: 1 }])).get(id(8))?.rows).toBe(5);
  });
  it("keeps component rules configurable and accepts exact boundaries", () => {
    const requirement = sectionMinimumSize(gallery());
    expect(sectionFits({ rows: 1, width: 100 }, requirement)).toBe(false);
    expect(sectionFits({ rows: 1.5, width: 20 }, requirement)).toBe(true);
    expect(sectionFits({ rows: 3, width: 19 }, requirement)).toBe(false);
    expect(
      sectionMinimumSize(gallery(), {
        ...defaultSectionSizeRules,
        gallery: { rows: 1, width: 25 },
      }),
    ).toEqual({ rows: 1, width: 25 });
  });
  it("accounts for nested blocks, hidden content and the strongest rule on each axis", () => {
    let n = 100;
    const draft = createSectionPreset({ kind: "services" }, () => id(n++));
    const rules = {
      ...defaultSectionSizeRules,
      service: { rows: 2, width: 30 },
      text: { rows: 1, width: 40 },
    };
    expect(sectionMinimumSize(draft, rules)).toEqual({ rows: 2, width: 40 });
    const group = draft.document.content[1];
    if (group) group.enabled = false;
    expect(sectionMinimumSize(draft, rules)).toEqual({ rows: 1, width: 40 });
  });
  it("stops a parent divider at the smallest allowed size of a nested placement", () => {
    const columns = splitLayoutCell(page(), id(2), "columns", [id(4), id(5)]);
    const layout = splitLayoutCell(columns, id(4), "rows", [id(6), id(7)]);
    const start = { clientX: 0, clientY: 0 };
    const sizes = new Map([[id(11), sectionMinimumSize(gallery())]]);
    const vertical = beginDividerDrag(layout, { afterId: id(2), beforeId: id(1) }, start, 800);
    expect(
      previewDividerDrag(constrainDividerDrag(vertical, sizes), { ...start, clientY: 300 }),
    ).toEqual(layout);
    const horizontal = beginDividerDrag(layout, { afterId: id(5), beforeId: id(4) }, start, 500);
    const next = previewDividerDrag(constrainDividerDrag(horizontal, sizes), {
      ...start,
      clientX: -400,
    });
    expect(layoutSizes(next).get(id(6))).toEqual({ rows: 1.5, width: 20 });
  });
});
