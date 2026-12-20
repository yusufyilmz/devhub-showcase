// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=990-20772
// source=public-packages/ui/src/chat/chat-note/ChatNote.tsx
// component=ChatNote

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const details = instance.getEnum("details", { false: false, true: true });

export default {
  example: figma.code`<ChatNote${renderProp("note", instance.getString("Note"))}${details ? figma.code` details="Sources and data use"` : undefined} />`,
  id: "mydevstudio-v2-chat-note",
  imports: ['import { ChatNote } from "@mydevstudio/ui/chat-note";'],
  metadata: { nestable: true },
};
