// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=604-6935
// source=public-packages/ui/src/planning/board/BoardCard.tsx
// component=BoardCard

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("state", {
  default: "default",
  focused: "focused",
  hover: "hover",
  "move-open": "move-open",
  moving: "moving",
  selected: "selected",
});

const layout = instance.getEnum("layout", {
  compact: "compact",
  detailed: "detailed",
  standard: "standard",
});
const compact = layout === "compact";
const detailed = layout === "detailed";
const title = instance.getString(compact ? "Compact title" : "Title");

const meta = compact
  ? instance.getBoolean("Show description")
    ? instance.getString("Description")
    : undefined
  : instance.getString("Meta");

const details = () => {
  const label = (name: string, fallback: string) => {
    const badge = instance.findInstance(name);
    return JSON.stringify(
      badge.type === "INSTANCE" ? badge.getString("Label") || fallback : fallback,
    );
  };
  const secondary = instance.getBoolean("Show secondary label")
    ? figma.code`, ${label("Secondary label", "Priority")}`
    : "";
  const due = instance.getBoolean("Show due date")
    ? renderProp("due", instance.getString("Due date"))
    : "";
  // Progress comes from the same controlled checklist as the checkboxes.
  const checklist = instance.getBoolean("Show checklist")
    ? figma.code` checklist={[{ ...checklist[0], title: ${JSON.stringify(instance.getString("Item 1"))} }, { ...checklist[1], title: ${JSON.stringify(instance.getString("Item 2"))} }]} onChecklistChange={onChecklistChange}`
    : "";
  const count = (prop: string, name: string) => {
    const value = instance.getString(name);
    return value.trim() && Number.isSafeInteger(Number(value)) && Number(value) >= 0
      ? renderProp(prop, Number(value))
      : "";
  };
  const activity = instance.getBoolean("Show card metadata")
    ? figma.code` assignee={assignee}${count("attachmentCount", "Attachment count")}${count("commentCount", "Comment count")}`
    : "";
  return figma.code` labels={[${label("MyDevStudio / Badge", "Booking")}${secondary}]}${due}${checklist}${activity} currentColumnId={columnId} moveTargets={columns} onMove={onMove}`;
};

const shimmer = instance.getBoolean("Shimmer") ? "" : figma.code` shimmer={false}`;
export default {
  example: figma.code`<BoardCard${renderProp("layout", layout)}${renderProp("state", state)}${renderProp("title", title)}${shimmer} onSelectedChange={onSelectedChange}${detailed ? details() : renderProp("meta", meta)} />`,
  id: "mydevstudio-v2-board-card",
  imports: ['import { BoardCard } from "@mydevstudio/ui/board-card";'],
  metadata: { nestable: true },
};
