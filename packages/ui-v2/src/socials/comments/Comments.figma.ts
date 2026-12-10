// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=714-6527
// source=packages/ui-v2/src/socials/comments/Comments.tsx
// component=Comments

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const viewport = instance.getEnum("Viewport", {
  Desktop: "desktop",
  Mobile: "mobile",
});
const state = instance.getEnum("State", {
  Collapsed: "ready",
  Empty: "ready",
  Error: "error",
  Expanded: "ready",
  Loading: "loading",
});
const expanded = instance.getEnum("State", {
  Collapsed: false,
  Empty: false,
  Error: false,
  Expanded: true,
  Loading: false,
});

export default {
  example: figma.code`<Comments${renderProp("compact", viewport === "mobile")}${renderProp("expanded", expanded)}${renderProp("state", state)} comments={[]} />`,
  id: "mydevstudio-v2-comments",
  imports: ['import { Comments } from "@shared/ui-v2/comments";'],
  metadata: { nestable: true },
};
