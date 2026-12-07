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
const { renderProp } = figma.helpers.react;
const props = figma.code`${renderProp("state", state)}`;

export default {
  example: figma.code`<Comments${props} comments={comments} />`,
  id: "mydevstudio-comments",
  imports: ['import { Comments } from "@shared/ui/socials";'],
};
