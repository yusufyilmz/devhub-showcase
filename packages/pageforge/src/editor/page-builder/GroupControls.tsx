"use client";

import { type DragEvent, useState } from "react";

import { useMessages } from "@internal/config/i18n/react";
import type {
  PageForgePageDraft as Page,
  PageForgeSectionPlacement as Placement,
  PageForgePageGroup as Row,
  PageForgePageSlot as Slot,
} from "@internal/types/page";
import { Button } from "@mydevstudio/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@mydevstudio/ui/dialog";
import { Move } from "@mydevstudio/ui/icons";

import { pageEditor } from "../../pages/editor";
import type { GroupEdit } from "../../pages/group-edits";
import { sectionName } from "../shared/DesignFields";

type MoveEdit = Extract<GroupEdit, { type: "move" }>;
type Props = { page: Page; change: (edit: GroupEdit) => void };

function nameOf(page: Page, item: Placement) {
  const section = page.sections.find((s) => s.id === item.sectionId);
  return section ? sectionName(section) : "";
}

// Both the dialog and a pointer drop skip the section's current position.
function moveTo(
  placementId: string,
  rowId: string,
  slot: Slot,
  beforeId?: string,
): MoveEdit | undefined {
  const current = slot.placements.findIndex((p) => p.id === placementId);
  if (placementId === beforeId || (current >= 0 && slot.placements[current + 1]?.id === beforeId))
    return;
  return { beforeId, placementId, rowId, slotId: slot.id, type: "move" };
}

export function usePlacementDrag(change: Props["change"]) {
  const [drag, setDrag] = useState<{ id: string; over?: string }>();
  const end = () => setDrag(undefined);
  function start(event: DragEvent, id: string) {
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("application/x-pageforge-placement", id);
    setDrag({ id });
  }
  function target(rowId: string, slot: Slot, beforeId?: string) {
    if (!drag) return;
    const operation = moveTo(drag.id, rowId, slot, beforeId);
    if (!operation) return;
    const over = beforeId ?? slot.id;
    return {
      "data-drop": drag.over === over ? (beforeId ? "before" : "end") : undefined,
      onDragEnter: () => setDrag({ id: drag.id, over }),
      onDragLeave: (event: DragEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null))
          setDrag({ id: drag.id });
      },
      onDragOver: (event: DragEvent) => event.preventDefault(),
      onDrop: (event: DragEvent) => {
        event.preventDefault();
        end();
        change(operation);
      },
    };
  }
  return { end, start, target };
}

export function MoveSection({
  change,
  page,
  placement,
  drag,
}: Props & { placement: Placement; drag: ReturnType<typeof usePlacementDrag> }) {
  const t = useMessages().studio.sectionTools;
  const title = `${t.moveSection} · ${nameOf(page, placement)}`;
  const [open, setOpen] = useState(false);
  return (
    <Dialog onOpenChange={setOpen} open={open}>
      <DialogTrigger asChild>
        <Button
          aria-label={title}
          className="cursor-grab"
          draggable
          onDragEnd={drag.end}
          onDragStart={(event) => drag.start(event, placement.id)}
          presentation="icon"
          size="sm"
          title={title}
          variant="ghost"
        >
          <Move />
        </Button>
      </DialogTrigger>
      {open && (
        <DialogContent
          bodyClassName="grid gap-md"
          description={t.moveHelp}
          onCloseAutoFocus={(event) => {
            const button = document.querySelector<HTMLElement>(
              `[data-placement="${placement.id}"] [draggable="true"]`,
            );
            if (button) {
              event.preventDefault();
              button.focus();
            }
          }}
          showDescription
          title={title}
        >
          {page.document.groups.map((row, i) =>
            row.slots.map((slot, j) => {
              const column =
                row.slots.length > 1 ? ` · ${j === 0 ? t.columnLeft : t.columnRight}` : "";
              const label = `${t.moveRow} ${i + 1}${column}`;
              const choices = [...slot.placements, undefined].flatMap((before) => {
                const op = moveTo(placement.id, row.id, slot, before?.id);
                if (!op) return [];
                const position = before ? `${t.moveBefore} ${nameOf(page, before)}` : t.columnEnd;
                return (
                  <DialogClose asChild key={before?.id ?? slot.id}>
                    <Button
                      aria-label={`${label} · ${position}`}
                      className="justify-start"
                      onClick={() => change(op)}
                      variant="outline"
                    >
                      <span className="truncate">{position}</span>
                    </Button>
                  </DialogClose>
                );
              });
              return (
                choices.length > 0 && (
                  <div className="grid min-w-0 gap-xs" key={slot.id}>
                    <h3 className="font-semibold">{label}</h3>
                    {choices}
                  </div>
                )
              );
            }),
          )}
        </DialogContent>
      )}
    </Dialog>
  );
}

export function CombineColumns({ change, page, row }: Props & { row: Row }) {
  const t = useMessages().studio.sectionTools;
  const [column, setColumn] = useState(0);
  const [open, setOpen] = useState(false);
  const slot = row.slots[column];
  if (row.slots.length !== 2 || !slot) return null;
  return (
    <Dialog
      onOpenChange={(next) => {
        setOpen(next);
        if (next) setColumn(0);
      }}
      open={open}
    >
      <DialogTrigger asChild>
        <Button className="w-full" size="sm" variant="outline">
          {t.combine}
        </Button>
      </DialogTrigger>
      {open && (
        <DialogContent
          actions={
            <>
              <DialogClose asChild>
                <Button variant="outline">{t.combineCancel}</Button>
              </DialogClose>
              <DialogClose asChild>
                <Button
                  onClick={() => change({ rowId: row.id, slotId: slot.id, type: "collapse" })}
                >
                  {t.combineApply}
                </Button>
              </DialogClose>
            </>
          }
          bodyClassName="grid gap-md"
          description={t.combineHelp}
          showDescription
          title={t.combine}
        >
          <div className="flex flex-wrap gap-sm">
            {[t.columnLeft, t.columnRight].map((label, index) => (
              <Button
                aria-pressed={column === index}
                key={label}
                onClick={() => setColumn(index)}
                variant={column === index ? "default" : "outline"}
              >
                {label}
              </Button>
            ))}
          </div>
          <ol className="grid gap-xs">
            {pageEditor.previewCollapse(page, row.id, slot.id).map((item, index) => (
              <li className="flex items-center gap-sm rounded-md border p-sm" key={item.id}>
                <span className="text-muted-foreground">{index + 1}</span>
                <span className="min-w-0 flex-1 wrap-anywhere">{nameOf(page, item)}</span>
                {!item.visible && (
                  <span className="text-sm text-muted-foreground">{t.combineHidden}</span>
                )}
              </li>
            ))}
          </ol>
        </DialogContent>
      )}
    </Dialog>
  );
}
