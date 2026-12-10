// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=604-7002
// source=packages/ui-v2/src/planning/board-card-comments/BoardCardComments.tsx
// component=BoardCardComments

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("state", {
  empty: "empty",
  error: "error",
  loading: "loading",
  ready: "ready",
});

export default {
  example: figma.code`<BoardCardComments${renderProp("state", state)} />`,
  id: "mydevstudio-v2-board-card-comments",
  imports: ['import { BoardCardComments } from "@shared/ui-v2/board-card-comments";'],
  metadata: { nestable: true },
};
