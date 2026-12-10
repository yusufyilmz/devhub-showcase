// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=990-20532
// source=packages/ui-v2/src/chat/chat-starter/ChatStarter.tsx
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
  example: figma.code`<ChatStarter${renderProp("title", instance.getString("Title#990:9"))}${renderProp("detail", instance.getString("Detail#990:16"))}${renderProp("layout", viewport === "mobile" ? "row" : "stacked")}${renderProp("selected", state === "selected")} />`,
  id: "mydevstudio-v2-chat-starter",
  imports: ['import { ChatStarter } from "@shared/ui-v2/chat-starter";'],
  metadata: { nestable: true },
};
