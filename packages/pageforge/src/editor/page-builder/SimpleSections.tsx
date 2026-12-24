import { useState } from "react";

import { useMessages } from "@internal/config/i18n/react";
import type { PageForgePageDraft } from "@internal/types/page";
import { Button } from "@mystudio/ui/button";
import { Eye, EyeOff, GripVertical, Plus, Settings } from "@mystudio/ui/icons";
import { MoveButtons, moveItem } from "@mystudio/ui/sortable-list";

import { sectionName } from "../../document/pages/editor";
import { orderedPlacements } from "./section-order";

export function SimpleSections({
  page,
  selected,
  disabled,
  open,
  setVisible,
  reorder,
  add,
  options,
}: {
  page: PageForgePageDraft;
  selected?: string;
  disabled: boolean;
  open: (sectionId: string) => void;
  setVisible: (sectionId: string, visible: boolean) => void;
  reorder: (sectionIds: string[]) => void;
  add: () => void;
  options: () => void;
}) {
  const t = useMessages().studio.sectionTools.simpleEditor;
  const [dragged, setDragged] = useState<string>();
  const rows = orderedPlacements(page).flatMap(({ placement }) => {
    const section = page.sections.find((item) => item.id === placement.sectionId);
    return section
      ? [{ id: section.id, label: sectionName(section), visible: placement.visible }]
      : [];
  });
  const ids = rows.map((row) => row.id);
  return (
    <section aria-label={t.sections} data-simple-list="">
      <h2>{t.sections}</h2>
      <ol aria-label={t.sections} className="grid gap-xs">
        {rows.map((row, index) => {
          const active = selected === row.id;
          const toggle = row.visible ? t.hide : t.showAgain;
          const moveTo = (to: number) => reorder(moveItem(ids, ids.indexOf(row.id), to));
          return (
            <li
              className="rounded-md data-[active=true]:bg-muted"
              data-active={active}
              draggable={!disabled}
              key={row.id}
              onDragEnd={() => setDragged(undefined)}
              onDragOver={(event) => dragged && event.preventDefault()}
              onDragStart={(event) => {
                event.dataTransfer.effectAllowed = "move";
                event.dataTransfer.setData("text/plain", row.label);
                setDragged(row.id);
              }}
              onDrop={(event) => {
                event.preventDefault();
                if (dragged) reorder(moveItem(ids, ids.indexOf(dragged), index));
                setDragged(undefined);
              }}
            >
              <div className="flex min-w-0 items-center gap-xs">
                <GripVertical aria-hidden="true" className="size-4 shrink-0 cursor-grab" />
                <Button
                  aria-current={active || undefined}
                  aria-label={`${t.edit} ${row.label}`}
                  className="min-w-0 flex-1 justify-start"
                  disabled={disabled}
                  onClick={() => open(row.id)}
                  size="sm"
                  title={row.label}
                  variant="ghost"
                >
                  <span className="truncate">{row.label}</span>
                </Button>
                <Button
                  aria-label={`${toggle} ${row.label}`}
                  disabled={disabled}
                  onClick={() => setVisible(row.id, !row.visible)}
                  presentation="icon"
                  size="sm"
                  title={toggle}
                  variant="ghost"
                >
                  {row.visible ? <Eye /> : <EyeOff />}
                </Button>
              </div>
              {active && rows.length > 1 && (
                <div className="flex justify-end gap-xs px-xs pb-xs">
                  <MoveButtons
                    count={rows.length}
                    disabled={disabled}
                    index={index}
                    label={row.label}
                    move={(step) => moveTo(index + step)}
                  />
                </div>
              )}
            </li>
          );
        })}
      </ol>
      <Button disabled={disabled} onClick={add} variant="outline">
        <Plus />
        {t.addSection}
      </Button>
      <Button disabled={disabled} onClick={options} variant="ghost">
        <Settings />
        {t.pageOptions}
      </Button>
    </section>
  );
}
