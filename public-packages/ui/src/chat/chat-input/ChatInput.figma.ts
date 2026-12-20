// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=990-20361
// source=public-packages/ui/src/chat/chat-input/ChatInput.tsx
// component=ChatInput

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const layout = instance.getEnum("layout", { inline: "inline", stacked: "stacked" });
const state = instance.getEnum("state", {
  empty: "empty",
  filled: "filled",
  generating: "generating",
});
const field = instance.findInstance("Message field");
const text = field.type === "INSTANCE" ? field.getString("Text") : undefined;
const badge = layout === "stacked" ? instance.findInstance("Context badge") : undefined;
const badgeCode =
  badge?.type === "INSTANCE"
    ? figma.code`<ChatContextBadge${renderProp("label", badge.getString("Label"))} />`
    : undefined;
const busy = state === "generating";
const value = state === "filled" || busy ? (text ?? "") : "";
const placeholder = state === "empty" ? text : undefined;

export default {
  example: figma.code`<ChatInput${renderProp("layout", layout)} value={draft}${renderProp("placeholder", placeholder)}${renderProp("busy", busy || undefined)}${badgeCode ? figma.code` badge={${badgeCode}}` : undefined} onChange={setDraft} onSubmit={send}${busy ? " onStop={stop}" : undefined} />`,
  id: "mydevstudio-v2-chat-input",
  imports: [
    'import { ChatInput } from "@mydevstudio/ui/chat-input";',
    ...(badgeCode
      ? ['import { ChatContextBadge } from "@mydevstudio/ui/chat-context-badge";']
      : []),
  ],
  metadata: { nestable: true, props: { busy, placeholder, value } },
};
