// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=995-20923
// source=public-packages/ui/src/chat/chat-bubble/ChatBubble.tsx
// component=ChatBubble

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const variant = instance.getEnum("Type", { received: "received", sent: "sent", system: "system" });
const size = instance.getEnum("size", { lg: "lg", md: "md", sm: "sm" });

export default {
  example: figma.code`<ChatBubble${renderProp("variant", variant)}${renderProp("size", size)}>{${JSON.stringify(instance.getString("Message"))}}</ChatBubble>`,
  id: "mydevstudio-v2-chat-bubble",
  imports: ['import { ChatBubble } from "@mydevstudio/ui/chat-bubble";'],
  metadata: { nestable: true },
};
