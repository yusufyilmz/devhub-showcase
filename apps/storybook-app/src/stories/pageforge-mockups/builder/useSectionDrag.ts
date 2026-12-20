import { type DragEvent, useState } from "react";

import { moveLayoutPlacement, type SectionSize } from "@internal/pageforge/sections";
import type { PageForgeLayoutCell } from "@internal/types/page";

import type { Sheet } from "./fixtures";
import { type Insert, insertion } from "./inserts";

type Source = { cellId: string } | { insert: Insert };
type Drop = { label: string; apply: () => Sheet };

export function useSectionDrag(
  sheet: Sheet,
  minimums: ReadonlyMap<string, SectionSize>,
  update: (next: Sheet, id: string) => void,
) {
  const [source, setSource] = useState<Source | null>(null);
  const [over, setOver] = useState<string>();

  function cancel() {
    setSource(null);
    setOver(undefined);
  }
  function draggable(item: Source) {
    return {
      draggable: true,
      onDragEnd: cancel,
      onDragStart(event: DragEvent) {
        event.dataTransfer.effectAllowed = "cellId" in item ? "move" : "copy";
        event.dataTransfer.setData("application/x-pageforge-section", "local");
        setSource(item);
      },
    };
  }
  function target(cell: PageForgeLayoutCell): Drop | null {
    if (!source) return null;
    if ("insert" in source) {
      const apply = insertion(sheet, cell, source.insert);
      if (!apply) return null;
      const replace = cell.placementId && source.insert.kind === "Sections";
      return { apply, label: `${replace ? "Replace with" : "Add"} ${source.insert.label}` };
    }
    const layout = moveLayoutPlacement(sheet.layout, source.cellId, cell.id, minimums);
    return layout
      ? { apply: () => ({ ...sheet, layout }), label: cell.placementId ? "Swap" : "Move here" }
      : null;
  }
  function cellProps(cell: PageForgeLayoutCell, select: () => void) {
    const drop = target(cell);
    const origin = source && "cellId" in source && source.cellId === cell.id;
    function finish() {
      if (drop) update(drop.apply(), cell.id);
      cancel();
    }
    return {
      ...(cell.placementId ? draggable({ cellId: cell.id }) : {}),
      "aria-description": source && !origin ? (drop?.label ?? "Doesn’t fit") : undefined,
      "data-hint": drop?.label ?? "Doesn’t fit",
      "data-over": over === cell.id,
      "data-target": source && !origin ? (drop ? "allowed" : "blocked") : undefined,
      onClick: source ? finish : select,
      onDragLeave: () => setOver(undefined),
      onDragOver(event: DragEvent) {
        if (!source) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = drop ? ("cellId" in source ? "move" : "copy") : "none";
        setOver(cell.id);
      },
      onDrop(event: DragEvent) {
        if (!source) return;
        event.preventDefault();
        finish();
      },
    };
  }
  return {
    active: !!source,
    cancel,
    cellProps,
    draggable,
    move: (cellId: string) => setSource({ cellId }),
  };
}

export type SectionDrag = ReturnType<typeof useSectionDrag>;
