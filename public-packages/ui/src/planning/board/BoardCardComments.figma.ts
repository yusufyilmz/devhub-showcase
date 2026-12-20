// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=604-7002
// source=public-packages/ui/src/planning/board/BoardCardComments.tsx
// component=BoardCardComments

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state =
  instance.getEnum("state", {
    empty: "empty",
    error: "error",
    loading: "loading",
    ready: "ready",
  } as const) ?? "ready";

const actions = {
  empty: figma.code` onSubmit={onSubmit}`,
  error: figma.code` onRetry={onRetry}`,
  loading: "",
  ready: figma.code` comments={comments} onSubmit={onSubmit} onReplyToComment={onReply}`,
};

export default {
  example: figma.code`<BoardCardComments${renderProp("state", state)}${actions[state]} />`,
  id: "mydevstudio-v2-board-card-comments",
  imports: ['import { BoardCardComments } from "@mydevstudio/ui/board-card-comments";'],
  metadata: { nestable: true },
};
