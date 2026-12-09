// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=714-6527
// source=packages/ui/src/socials/comments/Comments.tsx
// component=Comments

import figma from "figma";

const instance = figma.selectedInstance;
const state = instance.getEnum("State", {
  Collapsed: "ready",
  Empty: "ready",
  Error: "error",
  Expanded: "ready",
  Loading: "loading",
});
const expanded = instance.getEnum("State", { Expanded: true });
const hasComments = instance.getEnum("State", { Collapsed: true, Expanded: true });
const error = state === "error" ? figma.code` onRetry={retryComments}` : null;
const comments = hasComments ? figma.code` comments={comments}` : null;
const { renderProp } = figma.helpers.react;
const props = figma.code`${renderProp("state", state)}${renderProp("defaultExpanded", expanded)}`;

export default {
  example: figma.code`<Comments${props}${comments}${error} onSubmit={sendComment} />`,
  id: "mydevstudio-comments",
  imports: ['import { Comments } from "@shared/ui/socials";'],
};
