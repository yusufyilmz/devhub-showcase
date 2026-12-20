// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=604-6967
// source=public-packages/ui/src/planning/board/BoardColumn.tsx
// component=BoardColumn

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("state", {
  creating: "creating",
  "creating-empty": "creating-empty",
  "drop-target": "drop-target",
  empty: "empty",
  filled: "filled",
  loading: "loading",
});

const layout = instance.getEnum("layout", {
  compact: "compact",
  detailed: "detailed",
  standard: "standard",
});
const compact = layout === "compact";
const tag = instance.findInstance("Status tag");
const title =
  (tag.type === "INSTANCE" && tag.getString("Label")) ||
  instance.getString(compact ? "List title" : "Title");
const status =
  (tag.type === "INSTANCE" &&
    tag.getEnum("Type", {
      brand: "brand",
      danger: "danger",
      info: "info",
      neutral: "neutral",
      success: "success",
      warning: "warning",
    })) ||
  (compact ? "neutral" : "info");

const creating = state === "creating" || state === "creating-empty";
const withCards = state === "filled" || state === "creating";
const actions = creating
  ? figma.code` onCreateCard={onCreateCard} onCancelCreate={onCancelCreate}`
  : state === "empty" || state === "filled"
    ? figma.code` onAddCard={onAddCard}`
    : "";
const count =
  state !== "loading"
    ? withCards
      ? figma.code` count={cards.length}`
      : figma.code` count={0}`
    : "";
const props = figma.code`${renderProp("layout", layout)}${renderProp("state", state)}${renderProp("title", title)}${renderProp("status", status)}${count}${actions}`;

export default {
  example: withCards
    ? figma.code`<BoardColumn${props}>{cards}</BoardColumn>`
    : figma.code`<BoardColumn${props} />`,
  id: "mydevstudio-v2-board-column",
  imports: ['import { BoardColumn } from "@mydevstudio/ui/board-column";'],
  metadata: { nestable: true },
};
