// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=604-6967
// source=packages/ui-v2/src/planning/board-column/BoardColumn.tsx
// component=BoardColumn

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("state", {
  empty: "empty",
  filled: "filled",
  loading: "loading",
});

export default {
  example: figma.code`<BoardColumn${renderProp("state", state)} title="Doing" />`,
  id: "mydevstudio-v2-board-column",
  imports: ['import { BoardColumn } from "@shared/ui-v2/board-column";'],
  metadata: { nestable: true },
};
