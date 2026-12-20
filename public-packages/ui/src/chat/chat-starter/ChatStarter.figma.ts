// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=990-20532
// source=public-packages/ui/src/chat/chat-starter/ChatStarter.tsx
// component=ChatStarter

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("state", {
  default: "default",
  hover: "hover",
  selected: "selected",
});
const viewport = instance.getEnum("viewport", { desktop: "desktop", mobile: "mobile" });

export default {
  example: figma.code`<ChatStarter${renderProp("title", instance.getString("Title"))}${renderProp("detail", instance.getString("Detail"))}${renderProp("layout", viewport === "mobile" ? "row" : "stacked")}${renderProp("selected", state === "selected")} />`,
  id: "mydevstudio-v2-chat-starter",
  imports: ['import { ChatStarter } from "@mydevstudio/ui/chat-starter";'],
  metadata: { nestable: true },
};
