import {
  type PageForgeLayoutAxis as Axis,
  type PageForgeLayoutCell as Cell,
  type PageForgeSectionLayout as Layout,
  pageForgeLayoutLimits,
  pageForgeSectionLayoutSchema,
} from "@internal/types/page";

type Divider = { beforeId: string; afterId: string };
type Point = { clientX: number; clientY: number };
type Location = { axis: Axis; cells: Cell[]; index: number; cell: Cell; parent?: Cell };
const { precision } = pageForgeLayoutLimits;
const unitsOf = (weight: number) => Math.round(weight * precision);

export function createSectionLayout(rows: Cell[]): Layout {
  return pageForgeSectionLayoutSchema.parse({ rows, schemaVersion: 1 });
}

function locate(cells: Cell[], axis: Axis, id: string, parent?: Cell): Location | undefined {
  for (const [index, cell] of cells.entries()) {
    if (cell.id === id) return { axis, cell, cells, index, parent };
    if (cell.split) {
      const found = locate(cell.split.cells, cell.split.axis, id, cell);
      if (found) return found;
    }
  }
  return undefined;
}

function locationOf(layout: Layout, id: string) {
  const found = locate(layout.rows, "rows", id);
  if (!found) throw new RangeError("Missing layout cell");
  return found;
}

/** A click can open the linked section, or present insertion choices for an empty slot. */
export function getLayoutCell(layout: Layout, id: string): Cell {
  return locationOf(layout, id).cell;
}

function editLeaf(layout: Layout, id: string, edit: (leaf: Cell) => void): Layout {
  const next = structuredClone(layout);
  const leaf = getLayoutCell(next, id);
  if (leaf.split) throw new RangeError("Select an undivided cell");
  edit(leaf);
  return pageForgeSectionLayoutSchema.parse(next);
}

export function setLayoutPlacement(layout: Layout, id: string, placementId: string | null): Layout {
  return editLeaf(layout, id, (leaf) => {
    if (placementId === null) Reflect.deleteProperty(leaf, "placementId");
    else leaf.placementId = placementId;
  });
}

/** The original slot stays in its parent. The first child ID keeps its content. */
export function splitLayoutCell(
  layout: Layout,
  id: string,
  axis: Axis,
  childIds: readonly [string, string],
  position: "before" | "after" = "after",
): Layout {
  return editLeaf(layout, id, (leaf) => {
    const first: Cell = { id: childIds[0], weight: 0.5 };
    if (leaf.placementId) first.placementId = leaf.placementId;
    Reflect.deleteProperty(leaf, "placementId");
    const empty = { id: childIds[1], weight: 0.5 };
    leaf.split = { axis, cells: position === "before" ? [empty, first] : [first, empty] };
  });
}

/** Share the selected cell's space with a new neighbor on either side. */
export function addLayoutCell(
  layout: Layout,
  id: string,
  axis: Axis,
  newId: string,
  position: "before" | "after" = "after",
): Layout {
  const next = structuredClone(layout);
  const target = locationOf(next, id);
  if (target.axis !== axis) throw new RangeError("Split the cell to change direction");
  const total = unitsOf(target.cell.weight);
  if (total < 2) throw new RangeError("Insufficient space to divide");
  const added = Math.floor(total / 2);
  target.cell.weight = (total - added) / precision;
  const index = position === "before" ? target.index : target.index + 1;
  target.cells.splice(index, 0, { id: newId, weight: added / precision });
  return pageForgeSectionLayoutSchema.parse(next);
}

/** Unlink placements only. The host owns the corresponding section documents. */
export function deleteLayoutCell(layout: Layout, id: string) {
  const next = structuredClone(layout);
  const { cell, cells, index, parent } = locationOf(next, id);
  if (cells.length === 1) throw new RangeError("Keep at least one row");
  const detachedPlacementIds: string[] = [];
  function collect(item: Cell) {
    if (item.placementId) detachedPlacementIds.push(item.placementId);
    item.split?.cells.forEach(collect);
  }
  collect(cell);
  cells.splice(index, 1);
  const neighbor = cells[Math.max(0, index - 1)];
  if (!neighbor) throw new RangeError("Missing adjacent cell");
  if (parent && cells.length === 1) {
    Reflect.deleteProperty(parent, "split");
    Object.assign(parent, neighbor, { weight: parent.weight });
  } else {
    neighbor.weight = (unitsOf(neighbor.weight) + unitsOf(cell.weight)) / precision;
  }
  return { detachedPlacementIds, layout: next };
}

function neighbors(layout: Layout, divider: Divider) {
  const { axis, cells, index, cell: before } = locationOf(layout, divider.beforeId);
  const after = cells[index + 1];
  if (!after || after.id !== divider.afterId)
    throw new RangeError("Expected adjacent layout cells");
  return { after, axis, before };
}

/** Direct ratio edits and pointer drags share the same rounding and conservation rules. */
export function resizeDivider(layout: Layout, divider: Divider, ratio: number): Layout {
  if (!Number.isFinite(ratio) || ratio <= 0 || ratio >= 1)
    throw new RangeError("Invalid divider ratio");
  const next = structuredClone(layout);
  const { before, after } = neighbors(next, divider);
  const total = unitsOf(before.weight) + unitsOf(after.weight);
  const units = Math.min(total - 1, Math.max(1, Math.round(total * ratio)));
  if (before.weight === units / precision) return layout;
  before.weight = units / precision;
  after.weight = (total - units) / precision;
  return next;
}

function coordinate(axis: Axis, point: Point) {
  const position = axis === "rows" ? point.clientY : point.clientX;
  if (!Number.isFinite(position)) throw new RangeError("Invalid pointer position");
  return position;
}

/** Measure just the adjacent pair in client pixels, excluding gutters. Keep the drag outside history. */
export function beginDividerDrag(
  layout: Layout,
  divider: Divider,
  start: Point,
  extent: number,
  minPixels = 1,
) {
  if (!Number.isFinite(extent) || extent <= 0 || !Number.isFinite(minPixels) || minPixels <= 0)
    throw new RangeError("Invalid divider measurements");
  const { axis, before, after } = neighbors(layout, divider);
  const initial = before.weight / (before.weight + after.weight);
  // A slot already below the minimum can grow without jumping on pointer down.
  return {
    axis,
    divider: { ...divider },
    extent,
    initial,
    layout,
    max: Math.max(initial, 1 - minPixels / extent),
    min: Math.min(initial, minPixels / extent),
    origin: coordinate(axis, start),
  };
}

/** Preview from pointer down each time. Commit once on release or discard on cancel. */
export function previewDividerDrag(
  drag: ReturnType<typeof beginDividerDrag>,
  point: Point,
): Layout {
  const delta = coordinate(drag.axis, point) - drag.origin;
  const ratio = Math.max(drag.min, Math.min(drag.max, drag.initial + delta / drag.extent));
  return resizeDivider(drag.layout, drag.divider, ratio);
}
