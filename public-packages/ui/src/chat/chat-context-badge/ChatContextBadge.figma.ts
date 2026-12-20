// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=990-20356
// source=public-packages/ui/src/chat/chat-context-badge/ChatContextBadge.tsx
// component=ChatContextBadge

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<ChatContextBadge${renderProp("label", instance.getString("Label"))} />`,
  id: "mydevstudio-v2-chat-context-badge",
  imports: ['import { ChatContextBadge } from "@mydevstudio/ui/chat-context-badge";'],
  metadata: { nestable: true },
};
