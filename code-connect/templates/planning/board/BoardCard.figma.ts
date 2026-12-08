// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=604-6935
// source=packages/ui/src/planning/board/Board.tsx
// component=BoardCard

import figma from "figma";

const instance = figma.selectedInstance;
const state = instance.getEnum("state", {
  default: "default",
  focused: "focused",
  moving: "moving",
});
const { renderProp } = figma.helpers.react;
const props = figma.code`${renderProp("state", state)}`;

export default {
  example: figma.code`<BoardCard${props} title="Confirm Friday booking" />`,
  id: "mydevstudio-board-card",
  imports: ['import { BoardCard } from "@shared/ui/planning";'],
};
