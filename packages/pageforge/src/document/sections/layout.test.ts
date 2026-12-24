import { describe, expect, it } from "vitest";

import { id } from "../../__mocks__/fixtures";
import {
  addLayoutCell,
  beginDividerDrag,
  createHistory,
  createSectionLayout,
  deleteLayoutCell,
  getLayoutCell,
  previewDividerDrag,
  recordChange,
  redo,
  resizeDivider,
  setLayoutPlacement,
  splitLayoutCell,
  undo,
} from "./index";

const page = () =>
  createSectionLayout(
    [1, 3, 1].map((weight, i) => ({
      id: id(i + 1),
      placementId: id(i + 10),
      weight,
    })),
  );
const start = { clientX: 250, clientY: 200 };
const first = { afterId: id(2), beforeId: id(1) };
const inner = { afterId: id(5), beforeId: id(4) };

describe("Page dividers", () => {
  it("adds above or to the left without transferring the original placement to the new slot", () => {
    const layout = page();
    const above = addLayoutCell(layout, id(2), "rows", id(4), "before");
    expect(above.rows.map((row) => row.id)).toEqual([id(1), id(4), id(2), id(3)]);
    const left = splitLayoutCell(above, id(2), "columns", [id(5), id(6)], "before");
    expect(getLayoutCell(left, id(2)).split?.cells).toEqual([
      { id: id(6), weight: 0.5 },
      { id: id(5), placementId: id(11), weight: 0.5 },
    ]);
    expect(getLayoutCell(above, id(4)).placementId).toBeUndefined();
    expect(layout).toEqual(page());
  });
  it("adds a row below the selection, then removes it without shifting unrelated rows", () => {
    const layout = page();
    const added = addLayoutCell(layout, id(2), "rows", id(4));
    expect(added.rows.map((row) => row.id)).toEqual([id(1), id(2), id(4), id(3)]);
    expect(added.rows.map((row) => row.weight)).toEqual([1, 1.5, 1.5, 1]);
    expect(getLayoutCell(added, id(2)).placementId).toBe(id(11));
    expect(getLayoutCell(added, id(4)).placementId).toBeUndefined();
    expect(deleteLayoutCell(added, id(4))).toEqual({ detachedPlacementIds: [], layout });
    expect(() => addLayoutCell(layout, id(2), "rows", id(1))).toThrow();
    expect(() => addLayoutCell(layout, id(2), "columns", id(4))).toThrow();
  });
  it("adds a third column, collapses a single survivor and reports the detached placements", () => {
    const split = splitLayoutCell(page(), id(2), "columns", [id(4), id(5)]);
    const filled = setLayoutPlacement(split, id(5), id(13));
    const third = addLayoutCell(filled, id(5), "columns", id(6));
    expect(getLayoutCell(third, id(2)).split?.cells.map((c) => c.weight)).toEqual([
      0.5, 0.25, 0.25,
    ]);
    const removed = deleteLayoutCell(third, id(6));
    expect(removed.layout).toEqual(filled);
    const collapsed = deleteLayoutCell(filled, id(4));
    expect(collapsed.detachedPlacementIds).toEqual([id(11)]);
    expect(collapsed.layout.rows[1]).toEqual({ id: id(5), placementId: id(13), weight: 3 });
    const row = deleteLayoutCell(filled, id(2));
    expect(row.detachedPlacementIds).toEqual([id(11), id(13)]);
    expect(row.layout.rows.map((r) => r.weight)).toEqual([4, 1]);
    expect(undo(recordChange(createHistory(filled), row.layout)).present).toEqual(filled);
    const last = deleteLayoutCell(row.layout, id(1)).layout;
    expect(last.rows[0]?.weight).toBe(5);
    expect(() => deleteLayoutCell(last, id(3))).toThrow();
    expect(() => deleteLayoutCell(last, id(1))).toThrow();
  });
  it("resolves the clicked slot independently from the resize target", () => {
    const layout = splitLayoutCell(page(), id(2), "columns", [id(4), id(5)]);
    expect(getLayoutCell(layout, id(4)).placementId).toBe(id(11));
    expect(getLayoutCell(layout, id(5)).placementId).toBeUndefined();
    const filled = setLayoutPlacement(layout, id(5), id(13));
    expect(getLayoutCell(filled, id(5)).placementId).toBe(id(13));
    expect(setLayoutPlacement(filled, id(5), null)).toEqual(layout);
    expect(() => setLayoutPlacement(layout, id(5), id(11))).toThrow();
    expect(() => setLayoutPlacement(layout, id(2), id(13))).toThrow();
    expect(() => getLayoutCell(layout, id(99))).toThrow();
  });
  it("trades height between adjacent rows, relative to the original pointer down", () => {
    const initial = page();
    const drag = beginDividerDrag(initial, first, start, 800);
    expect(drag.axis).toBe("rows");
    expect(previewDividerDrag(drag, { clientX: 300, clientY: 200 })).toBe(initial);
    const preview = previewDividerDrag(drag, { clientX: 600, clientY: 260 });
    expect(preview.rows.map((row) => row.weight)).toEqual([1.3, 2.7, 1]);
    const next = previewDividerDrag(drag, { clientX: 600, clientY: 300 });
    expect(next.rows.map((row) => row.weight)).toEqual([1.5, 2.5, 1]);
    expect(next.rows[2]).toEqual(initial.rows[2]);
    expect(previewDividerDrag(drag, start)).toBe(initial);
    expect(initial).toEqual(page());
    const history = recordChange(createHistory(initial), next);
    expect(undo(history).present).toEqual(initial);
    expect(redo(undo(history)).present).toEqual(next);
  });

  it("divides content equally, keeps its placement and moves just that divider to 70/30", () => {
    const rows = resizeDivider(page(), first, 0.375);
    const split = splitLayoutCell(rows, id(2), "columns", [id(4), id(5)]);
    expect(split.rows[1]).toEqual({
      id: id(2),
      split: {
        axis: "columns",
        cells: [
          { id: id(4), placementId: id(11), weight: 0.5 },
          { id: id(5), weight: 0.5 },
        ],
      },
      weight: 2.5,
    });
    const drag = beginDividerDrag(split, inner, start, 500);
    expect(drag.axis).toBe("columns");
    const adjusted = previewDividerDrag(drag, { clientX: 350, clientY: 20 });
    expect(adjusted.rows[1]?.split?.cells.map((cell) => cell.weight)).toEqual([0.7, 0.3]);
    expect(adjusted.rows.map((row) => row.weight)).toEqual([1.5, 2.5, 1]);
    expect(adjusted).toEqual(resizeDivider(split, inner, 0.7));
    expect(JSON.stringify(adjusted)).not.toMatch(/client|pixels|extent/i);
    const nested = splitLayoutCell(adjusted, id(5), "rows", [id(6), id(7)]);
    const resized = resizeDivider(nested, { afterId: id(7), beforeId: id(6) }, 0.25);
    expect(resized.rows[1]?.split?.cells[1]?.split?.cells.map((cell) => cell.weight)).toEqual([
      0.25, 0.75,
    ]);
  });

  it("respects minimums on both sides without jumping or accumulating errors", () => {
    const drag = beginDividerDrag(page(), first, start, 800, 50);
    expect(
      previewDividerDrag(drag, { ...start, clientY: -900 }).rows.map((row) => row.weight),
    ).toEqual([0.25, 3.75, 1]);
    expect(
      previewDividerDrag(drag, { ...start, clientY: 1200 }).rows.map((row) => row.weight),
    ).toEqual([3.75, 0.25, 1]);
    const small = beginDividerDrag(page(), first, start, 80, 40);
    expect(previewDividerDrag(small, { ...start, clientY: 0 })).toEqual(page());
    let layout = page();
    for (let i = 0; i < 100; i++) layout = resizeDivider(layout, first, (i + 1) / 101);
    expect(getLayoutCell(layout, id(1)).weight + getLayoutCell(layout, id(2)).weight).toBeCloseTo(
      4,
      10,
    );
    expect(resizeDivider(layout, first, 0.25)).toEqual(page());
  });

  it("rejects stale, unrelated or invalid divider targets and bad measurements", () => {
    const split = splitLayoutCell(page(), id(2), "columns", [id(4), id(5)]);
    for (const afterId of [id(1), id(3), id(4), id(99)])
      expect(() => resizeDivider(split, { ...first, afterId }, 0.3)).toThrow();
    for (const extent of [0, -1, Number.POSITIVE_INFINITY, Number.NaN])
      expect(() => beginDividerDrag(split, first, start, extent)).toThrow();
    expect(() =>
      previewDividerDrag(beginDividerDrag(split, first, start, 800), {
        ...start,
        clientY: Number.NaN,
      }),
    ).toThrow();
    for (const ratio of [-1, 0, 1, 1.1, Number.NaN])
      expect(() => resizeDivider(split, first, ratio)).toThrow();
    expect(() => splitLayoutCell(split, id(2), "rows", [id(6), id(7)])).toThrow();
    expect(() => splitLayoutCell(split, id(3), "columns", [id(4), id(6)])).toThrow();
    expect(() => splitLayoutCell(split, id(99), "columns", [id(6), id(7)])).toThrow();
  });
});
