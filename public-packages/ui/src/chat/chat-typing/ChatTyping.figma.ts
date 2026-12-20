// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=995-20969
// source=public-packages/ui/src/chat/chat-typing/ChatTyping.tsx
// component=ChatTyping

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const size = instance.getEnum("size", { lg: "lg", md: "md", sm: "sm" });
const bubble = instance.getEnum("bubble", { false: false, true: true });

export default {
  example: figma.code`<ChatTyping${renderProp("size", size)}${renderProp("bubble", bubble)} />`,
  id: "mydevstudio-v2-chat-typing",
  imports: ['import { ChatTyping } from "@mydevstudio/ui/chat-typing";'],
  metadata: { nestable: true },
};
