// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=604-6935
// source=packages/ui-v2/src/planning/board-card/BoardCard.tsx
// component=BoardCard

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("state", {
  default: "default",
  focused: "focused",
  moving: "moving",
});

export default {
  example: figma.code`<BoardCard${renderProp("state", state)} title=${instance.getString("Title#1943:0")} meta=${instance.getString("Meta#1943:4")} />`,
  id: "mydevstudio-v2-board-card",
  imports: ['import { BoardCard } from "@shared/ui-v2/board-card";'],
  metadata: { nestable: true },
};
