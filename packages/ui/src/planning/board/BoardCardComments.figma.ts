// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=604-7002
// source=packages/ui/src/planning/board/Board.tsx
// component=BoardCardComments

import figma from "figma";

const instance = figma.selectedInstance;
const state = instance.getEnum("state", {
  empty: "empty",
  error: "error",
  loading: "loading",
  ready: "ready",
});
const { renderProp } = figma.helpers.react;
const props = figma.code`${renderProp("state", state)}`;

export default {
  example: figma.code`<BoardCardComments${props} />`,
  id: "mydevstudio-board-card-comments",
  imports: ['import { BoardCardComments } from "@shared/ui/planning";'],
};
