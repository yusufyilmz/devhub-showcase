// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=995-20994
// source=public-packages/ui/src/chat/chat-typing-indicator/ChatTypingIndicator.tsx
// component=ChatTypingIndicator

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const users = instance.getEnum("users", { multiple: "multiple", single: "single" });
const label =
  users === "multiple" ? instance.getString("Multiple-user label") : instance.getString("Label");

export default {
  example: figma.code`<ChatTypingIndicator users={${users === "multiple" ? '["Alex", "Sam"]' : '["Alex"]'}}${renderProp("label", label)} />`,
  id: "mydevstudio-v2-chat-typing-indicator",
  imports: ['import { ChatTypingIndicator } from "@mydevstudio/ui/chat-typing-indicator";'],
  metadata: { nestable: true },
};
