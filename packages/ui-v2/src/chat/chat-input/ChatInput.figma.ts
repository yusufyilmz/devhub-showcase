// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=995-21009
// source=packages/ui-v2/src/chat/chat-input/ChatInput.tsx
// component=ChatInput

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("state", { disabled: "disabled", empty: "empty", filled: "filled" });

export default {
  example: figma.code`<ChatInput${renderProp("value", state === "empty" ? "" : "Hello! Could you help me?")}${renderProp("disabled", state === "disabled")} onChange={setValue} onSend={send} />`,
  id: "mydevstudio-v2-chat-input",
  imports: ['import { ChatInput } from "@shared/ui-v2/chat-input";'],
  metadata: { nestable: true },
};
