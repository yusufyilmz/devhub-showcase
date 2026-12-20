// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=990-20602
// source=public-packages/ui/src/chat/chat-starters/ChatStarters.tsx
// component=ChatStarters

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const context = instance.getEnum("context", { portfolio: "portfolio", studio: "studio" });
const viewport = instance.getEnum("viewport", { desktop: "desktop", mobile: "mobile" });

export default {
  example: figma.code`<ChatStarters${renderProp("context", context)}${renderProp("layout", viewport === "mobile" ? "row" : "stacked")} starters={starters} onPick={setDraft} />`,
  id: "mydevstudio-v2-chat-starters",
  imports: ['import { ChatStarters } from "@mydevstudio/ui/chat-starters";'],
  metadata: { nestable: true },
};
