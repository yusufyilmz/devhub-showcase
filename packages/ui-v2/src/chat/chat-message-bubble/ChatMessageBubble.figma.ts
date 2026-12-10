// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=995-20942
// source=packages/ui-v2/src/chat/chat-message-bubble/ChatMessageBubble.tsx
// component=ChatMessageBubble

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const variant = instance.getEnum("role", { received: "received", sent: "sent" });
const showSenderStatus = instance.getBoolean("Show sender status#995:13");

export default {
  example: figma.code`<ChatMessageBubble${renderProp("variant", variant)}${renderProp("sender", instance.getString("Sender#995:10"))}${renderProp("status", showSenderStatus ? "online" : undefined)}${renderProp("showSenderStatus", showSenderStatus)}${renderProp("time", instance.getString("Time#995:16"))}${renderProp("delivery", instance.getString("Delivery#995:19"))}>Message</ChatMessageBubble>`,
  id: "mydevstudio-v2-chat-message-bubble",
  imports: ['import { ChatMessageBubble } from "@shared/ui-v2/chat-message-bubble";'],
  metadata: { nestable: true },
};
