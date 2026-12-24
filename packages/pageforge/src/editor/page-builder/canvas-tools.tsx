import type {
  PageForgePageDraft,
  PageForgeSectionDraft,
  PageForgeSectionNode,
} from "@internal/types/page";

import { pageEditor as model } from "../../document/pages/editor";
import {
  insertionSides,
  sectionLocation,
  type InsertTarget as Target,
} from "../../document/pages/group-edits";
import type { CanvasTools } from "../../renderer/canvas-layout";
import { CanvasActions, ResizeHandle } from "./CanvasControls";
import type { Update } from "./PagePanels";

type Content = PageForgeSectionDraft["document"]["content"];
type Side = "above" | "below" | "left" | "right";

/** Handles on the blocks of the open section. */
export function blockCanvasTools({
  content,
  selected,
  changeBlock,
  insert,
}: {
  content: Content;
  selected?: string;
  changeBlock: (id: string, update: (node: PageForgeSectionNode, content: Content) => void) => void;
  insert: (id: string, side: Side) => void;
}): CanvasTools {
  return {
    blocks: {
      block: (node) => (
        <>
          <CanvasActions
            hide={() =>
              changeBlock(node.id, (item) => {
                item.enabled = false;
              })
            }
            insert={(side) => insert(node.id, side)}
            kind="block"
            remove={() =>
              changeBlock(node.id, (_, nodes) => model.blocks.removeBlock(nodes, node.id))
            }
            sides={model.blocks.sides(content, node.id)}
          />
          <ResizeHandle
            commit={(size) =>
              changeBlock(node.id, (item) => {
                item.minHeight = size;
              })
            }
            label="Resize block height"
            value={node.minHeight}
          />
        </>
      ),
      selected,
      split: (group, percent) => (
        <ResizeHandle
          columns
          commit={(size) =>
            changeBlock(group.id, (item) => {
              if (item.kind === "group") item.leftPercent = size;
            })
          }
          label="Resize block columns"
          value={percent}
        />
      ),
    },
  };
}

/** Handles on the rows and sections of the page. */
export function pageCanvasTools({
  page,
  selected,
  select,
  change,
  insert,
}: {
  page: PageForgePageDraft;
  selected?: string;
  select: (id: string) => void;
  change: (update: Update) => void;
  insert: (target: Target) => void;
}): CanvasTools {
  return {
    row: (row) => {
      const resize = (field: "minHeight" | "leftPercent", size: number) =>
        change({ changes: { [field]: size }, rowId: row.id, type: "layout" });
      return (
        <>
          <ResizeHandle
            commit={(size) => resize("minHeight", size)}
            label="Resize row height"
            select={() => select(row.id)}
            value={typeof row.minHeight === "number" ? row.minHeight : undefined}
          />
          {row.slots.length === 2 && (
            <ResizeHandle
              columns
              commit={(size) => resize("leftPercent", size)}
              label="Resize page columns"
              select={() => select(row.id)}
              value={row.leftPercent}
            />
          )}
        </>
      );
    },
    section: (key) => {
      const row = sectionLocation(page, key)?.group;
      if (!row) return null;
      return (
        <CanvasActions
          hide={() =>
            change((draft) => {
              const placement = model.placementFor(draft, key);
              if (placement) placement.visible = false;
            })
          }
          insert={(side) => insert({ rowId: row.id, side })}
          kind="section"
          remove={() => change((draft) => model.removeSection(draft, key))}
          sides={insertionSides(row)}
        />
      );
    },
    selected,
  };
}
