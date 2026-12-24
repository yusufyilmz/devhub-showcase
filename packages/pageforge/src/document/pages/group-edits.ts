import { z } from "zod";

import {
  pageForgeIdSchema as id,
  type PageForgePageDraft as Page,
  type PageForgeSectionDraft,
  pageForgePageDraftSchema,
  pageForgeSectionDraftSchema,
  pageLimits,
} from "@internal/types/page";

import { copySection } from "../sections/identity";

const group = pageForgePageDraftSchema.shape.document.shape.groups.element;
const placement = group.shape.slots.element.shape.placements.element;
const layout = z.strictObject(group.shape).omit({ id: true, slots: true });
const destination = { rowId: id, slotId: id };
const target = z.union([
  z.strictObject({ rowId: id, side: z.enum(["above", "below", "left", "right"]) }),
  z.strictObject({ ...destination, side: z.literal("inside") }),
]);
const operation = z.discriminatedUnion("type", [
  z.strictObject({
    beforeId: id.optional(),
    group,
    sections: pageForgePageDraftSchema.shape.sections,
    type: z.literal("insertGroup"),
  }),
  z.strictObject({
    section: pageForgeSectionDraftSchema,
    target: target.optional(),
    type: z.literal("insertSection"),
  }),
  z.strictObject({ beforeId: id.optional(), rowId: id, type: z.literal("moveRow") }),
  z.strictObject({
    ...destination,
    beforeId: id.optional(),
    placementId: id,
    type: z.literal("move"),
  }),
  z.strictObject({ placementId: id, type: z.literal("duplicate") }),
  z.strictObject({ ...destination, type: z.literal("collapse") }),
  z.strictObject({
    placementId: id,
    type: z.literal("visibility"),
    visibility: placement.shape.visibility,
  }),
  z.strictObject({ changes: layout, rowId: id, type: z.literal("layout") }),
  z.strictObject({
    changes: placement.shape.presentation.partial(),
    placementId: id,
    type: z.literal("presentation"),
  }),
]);
const batch = z.array(operation).min(1).max(pageLimits.placementsPerPage);
export type InsertTarget = z.output<typeof target>;
export type GroupEdit = z.output<typeof operation>;

function find<T extends { id: string }>(items: T[], id: string) {
  const item = items.find((item) => item.id === id);
  if (!item) throw new RangeError("The selected item is no longer here");
  return item;
}

function insertBefore<T extends { id: string }>(items: T[], item: T, beforeId?: string) {
  const index = beforeId === undefined ? items.length : items.indexOf(find(items, beforeId));
  items.splice(index, 0, item);
}

/** Resolve the containing row, slot and placement in document order. */
export function sectionLocation(page: Page, sectionId: string) {
  for (const group of page.document.groups) {
    for (const slot of group.slots) {
      const placement = slot.placements.find((item) => item.sectionId === sectionId);
      if (placement) return { group, placement, slot };
    }
  }
  return undefined;
}

export function insertionSides(row: Page["document"]["groups"][number]) {
  return row.slots.length === 2
    ? (["above", "below"] as const)
    : (["above", "below", "left", "right"] as const);
}

function locate(page: Page, placementId: string) {
  for (const row of page.document.groups) {
    for (const { placements } of row.slots) {
      const placement = placements.find((item) => item.id === placementId);
      if (placement) return { index: placements.indexOf(placement), placement, placements };
    }
  }
  throw new RangeError("The section is no longer on this page");
}

/** Reading order includes hidden placements. The retained column supplies the merged slot theme. */
export function previewCollapse(page: Page, rowId: string, slotId: string) {
  const row = find(page.document.groups, rowId);
  if (row.slots.length !== 2) throw new RangeError("Select a two-column row");
  find(row.slots, slotId);
  return row.slots.flatMap((slot) => slot.placements);
}

function insertSection(page: Page, section: PageForgeSectionDraft, target?: InsertTarget) {
  const groups = page.document.groups;
  const slot = {
    id: crypto.randomUUID(),
    placements: [
      {
        id: crypto.randomUUID(),
        presentation: { surface: "plain", variant: "composition", width: "contained" } as const,
        sectionId: section.id,
        visible: true,
      },
    ],
  };
  if (!target) groups.push({ id: crypto.randomUUID(), slots: [slot] });
  else {
    const row = find(groups, target.rowId);
    if (target.side === "inside") {
      find(row.slots, target.slotId).placements.push(...slot.placements);
    } else if (target.side === "left" || target.side === "right") {
      if (row.slots.length !== 1) throw new RangeError("This row already has two columns");
      row.slots.splice(target.side === "left" ? 0 : 1, 0, slot);
    } else {
      groups.splice(groups.indexOf(row) + Number(target.side === "below"), 0, {
        id: crypto.randomUUID(),
        slots: [slot],
      });
    }
  }
  page.sections.push(section);
}

function duplicate(page: Page, placementId: string) {
  const { placement, placements, index } = locate(page, placementId);
  const { document, id } = find(page.sections, placement.sectionId);
  const copy =
    document.kind === "composition"
      ? copySection({ document, id }, () => crypto.randomUUID())
      : { document, id: crypto.randomUUID() };
  if (copy.document.kind === "composition" && copy.document.anchor)
    copy.document.anchor = `section-${copy.id}`;
  page.sections.push(copy);
  placements.splice(index + 1, 0, {
    ...structuredClone(placement),
    id: crypto.randomUUID(),
    sectionId: copy.id,
  });
}

function edit(page: Page, op: GroupEdit) {
  const groups = page.document.groups;
  switch (op.type) {
    case "insertGroup":
      insertBefore(groups, op.group, op.beforeId);
      page.sections.push(...op.sections);
      return;
    case "insertSection":
      return insertSection(page, op.section, op.target);
    case "moveRow": {
      const row = find(groups, op.rowId);
      groups.splice(groups.indexOf(row), 1);
      return insertBefore(groups, row, op.beforeId);
    }
    case "move": {
      const row = find(groups, op.rowId);
      const target = find(row.slots, op.slotId);
      const { placement, placements, index } = locate(page, op.placementId);
      // Resolve the anchor after removal, including for a move inside the same column.
      placements.splice(index, 1);
      return insertBefore(target.placements, placement, op.beforeId);
    }
    case "duplicate":
      return duplicate(page, op.placementId);
    case "collapse": {
      const row = find(groups, op.rowId);
      const placements = previewCollapse(page, op.rowId, op.slotId);
      row.slots = [{ ...find(row.slots, op.slotId), placements }];
      row.leftPercent = undefined;
      row.pinSlotId = undefined;
      return;
    }
    case "layout":
      Object.assign(find(groups, op.rowId), op.changes);
      return;
    case "visibility":
      locate(page, op.placementId).placement.visibility = op.visibility;
      return;
    case "presentation":
      Object.assign(locate(page, op.placementId).placement.presentation, op.changes);
      return;
  }
}

/** Commit the returned snapshot once to the page history. Retry saves with that same snapshot. */
export function applyGroupEdits(page: Page, operations: readonly GroupEdit[]): Page {
  const draft = structuredClone(page);
  for (const op of batch.parse(operations)) edit(draft, op);
  return pageForgePageDraftSchema.parse(draft);
}
