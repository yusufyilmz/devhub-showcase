// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=604-6967
// source=packages/ui/src/planning/board/Board.tsx
// component=BoardColumn

import figma from "figma";

const instance = figma.selectedInstance;
const loading = instance.getEnum("state", { empty: false, filled: false, loading: true });
const { renderProp } = figma.helpers.react;
const props = figma.code`${renderProp("loading", loading)}`;

export default {
  example: figma.code`<BoardColumn${props} title="Doing" cards={cards} />`,
  id: "mydevstudio-board-column",
  imports: ['import { BoardColumn } from "@shared/ui/planning";'],
};
