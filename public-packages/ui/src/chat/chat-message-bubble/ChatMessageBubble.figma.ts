// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=995-20942
// source=public-packages/ui/src/chat/chat-message-bubble/ChatMessageBubble.tsx
// component=ChatMessageBubble

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const variant = instance.getEnum("role", { received: "received", sent: "sent" });
const showSenderStatus = instance.getBoolean("Show sender status");

export default {
  example: figma.code`<ChatMessageBubble${renderProp("variant", variant)}${renderProp("sender", instance.getString("Sender"))}${renderProp("status", showSenderStatus ? "online" : undefined)}${renderProp("showSenderStatus", showSenderStatus)}${renderProp("time", instance.getString("Time"))}${renderProp("delivery", instance.getString("Delivery"))}>Message</ChatMessageBubble>`,
  id: "mydevstudio-v2-chat-message-bubble",
  imports: ['import { ChatMessageBubble } from "@mydevstudio/ui/chat-message-bubble";'],
  metadata: { nestable: true },
};
