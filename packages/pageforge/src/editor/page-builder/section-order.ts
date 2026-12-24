import type { PageForgePageDraft } from "@internal/types/page";

import type { GroupEdit } from "../../document/pages/group-edits";

/** Sections in the order a visitor reads them, with the row and column that hold each one. */
export function orderedPlacements(page: PageForgePageDraft) {
  return page.document.groups.flatMap((row) =>
    row.slots.flatMap((slot) => slot.placements.map((placement) => ({ placement, row, slot }))),
  );
}

const alone = ({ row, slot }: ReturnType<typeof orderedPlacements>[number]) =>
  row.slots.length === 1 && slot.placements.length === 1;

/** Turns a new list order, with one section moved, into the matching page edit. */
export function reorderSections(
  page: PageForgePageDraft,
  sectionIds: readonly string[],
): GroupEdit | undefined {
  const current = orderedPlacements(page);
  const before = current.map((item) => item.placement.sectionId);
  if (before.join() === sectionIds.join()) return undefined;
  const without = (ids: readonly string[], id: string) => ids.filter((item) => item !== id).join();
  // Moving either of two swapped neighbours gives the same order, so the first match is enough.
  const movedId = before.find((id) => without(before, id) === without(sectionIds, id));
  const moved = current.find((item) => item.placement.sectionId === movedId);
  if (!moved || !movedId) return undefined;
  const nextId = sectionIds[sectionIds.indexOf(movedId) + 1];
  const next = current.find((item) => item.placement.sectionId === nextId);
  const anchor = next ?? current.at(-1);
  if (!anchor) return undefined;
  // A section that fills its own row moves with it, so the row keeps its design.
  if (alone(moved) && alone(anchor))
    return { beforeId: next?.row.id, rowId: moved.row.id, type: "moveRow" };
  return {
    beforeId: next?.placement.id,
    placementId: moved.placement.id,
    rowId: anchor.row.id,
    slotId: anchor.slot.id,
    type: "move",
  };
}
