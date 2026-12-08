// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=604-6967
// source=packages/ui/src/planning/board/Board.tsx
// component=BoardColumn

import figma from "figma";

const instance = figma.selectedInstance;
const state = instance.getEnum("state", { empty: "empty", filled: "filled", loading: "loading" });
const loading = state === "loading" ? true : undefined;
const { renderProp } = figma.helpers.react;
const props = figma.code`${renderProp("loading", loading)}`;
const body =
  state === "empty"
    ? figma.code` onAddCard={addCard}`
    : state === "filled"
      ? figma.code` cards={cards}`
      : null;

export default {
  example: figma.code`<BoardColumn${props} title="Doing"${body} />`,
  id: "mydevstudio-board-column",
  imports: ['import { BoardColumn } from "@shared/ui/planning";'],
};
