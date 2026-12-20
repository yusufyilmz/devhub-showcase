import styles from "./playground.module.css";

import { useState } from "react";

import { Button } from "@mydevstudio/ui/button";
import {
  AppWindow,
  ChevronDown,
  Columns2,
  Columns3,
  GalleryHorizontal,
  Grid2X2,
  Image,
  Images,
  LayoutPanelTop,
  ListCollapse,
  Mail,
  PanelTop,
  Plus,
  Rows2,
  Type,
} from "@mydevstudio/ui/icons";
import { SegmentedControl } from "@mydevstudio/ui/segmented-control";

import { isHidden } from "./fixtures";
import { type Insert, insertion, inserts } from "./inserts";
import { BrowseCatalog } from "./SectionCatalog";
import type { InspectorProps } from "./SectionPlayground";

const icons: Record<string, typeof Type> = {
  Card: AppWindow,
  Contact: Mail,
  FAQ: ListCollapse,
  Gallery: Images,
  Grid: Grid2X2,
  Header: PanelTop,
  Mixed: LayoutPanelTop,
  Photo: Image,
  Row: Columns3,
  Services: GalleryHorizontal,
  Split: Columns2,
  Stack: Rows2,
  Text: Type,
};

export function InsertTray({
  sheet,
  slot,
  drag,
  update,
  docked = false,
}: InspectorProps & { docked?: boolean }) {
  const [kind, setKind] = useState("Blocks");
  const [collapsed, setCollapsed] = useState(false);
  const { cell } = slot;
  const hidden = isHidden(sheet, slot);
  const items = inserts.filter((item) => item.kind === kind);
  const apply = (item: Insert) => (hidden ? null : insertion(sheet, cell, item));
  const action = (item: Insert) =>
    item.kind === "Sections" && cell.placementId ? "Replace with " : "Add ";
  const destination = cell.placementId ? sheet.sections[cell.placementId].document.name : slot.path;
  if (collapsed)
    return (
      <Button aria-expanded={false} onClick={() => setCollapsed(false)} size="sm" variant="outline">
        <Plus />
        Add content
      </Button>
    );
  return (
    <section aria-label="Insert content" className={styles.tray}>
      {docked && <h2 className="text-sm font-semibold">Add content</h2>}
      <div className={styles.bar}>
        <SegmentedControl
          aria-label="Insert type"
          onValueChange={setKind}
          options={["Blocks", "Layouts", "Sections"].map((value) => ({ label: value, value }))}
          value={kind}
        />
        <div className="flex items-center gap-xs">
          <BrowseCatalog
            action={(item) => {
              const insert = apply(item);
              return {
                apply: insert ? () => update(insert()) : undefined,
                label: action(item) + item.label,
                reason: hidden
                  ? "Show this slot to add content."
                  : insert
                    ? undefined
                    : `Choose a slot with at least ${item.minimum.rows} row units and ${item.minimum.width}% width.`,
              };
            }}
            destination={`Destination · ${destination}`}
            entries={inserts}
            initial={items[0]}
            theme={sheet.theme}
          />
          {!docked && (
            <Button
              aria-expanded
              aria-label="Collapse tray"
              onClick={() => setCollapsed(true)}
              presentation="icon"
              size="sm"
              title="Collapse tray"
              variant="ghost"
            >
              <ChevronDown />
            </Button>
          )}
        </div>
      </div>
      <div className={styles.strip}>
        {items.map((item) => {
          const Icon = icons[item.label];
          const insert = apply(item);
          return (
            <div className={styles.choice} key={item.label} {...drag.draggable({ insert: item })}>
              <button
                className={styles.tile}
                disabled={!insert}
                onClick={() => {
                  if (insert) update(insert());
                }}
                type="button"
              >
                <Icon aria-hidden="true" />
                <span className="sr-only">{action(item)}</span>
                {item.label}
                {!insert && !hidden && (
                  <small>
                    {item.minimum.rows} row min · {item.minimum.width}%
                  </small>
                )}
              </button>
            </div>
          );
        })}
      </div>
      <p className="text-xs text-muted-foreground" role="status">
        {hidden
          ? "Show this slot or select another to add content."
          : kind === "Sections" && cell.placementId
            ? `Click to replace ${destination}, or drag to a different cell.`
            : `Click to add to ${destination}, or drag onto the page.`}
      </p>
    </section>
  );
}
