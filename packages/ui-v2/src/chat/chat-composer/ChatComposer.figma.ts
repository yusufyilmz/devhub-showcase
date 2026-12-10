// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=990-20361
// source=packages/ui-v2/src/chat/chat-composer/ChatComposer.tsx
// component=ChatComposer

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
const text = field.type === "INSTANCE" ? field.getString("Text#199:6") : undefined;
const badge = layout === "stacked" ? instance.findInstance("Context badge") : undefined;
const badgeCode = badge?.type === "INSTANCE" ? badge.executeTemplate().example : undefined;
const busy = state === "generating";
const value = state === "filled" || busy ? (text ?? "") : "";
const placeholder = state === "empty" ? text : undefined;

export default {
  example: figma.code`<ChatComposer${renderProp("layout", layout)}${renderProp("value", value)}${renderProp("placeholder", placeholder)}${renderProp("busy", busy || undefined)}${badgeCode ? figma.code` badge={${badgeCode}}` : undefined} onChange={setDraft} onSubmit={send}${busy ? " onStop={stop}" : undefined} />`,
  id: "mydevstudio-v2-chat-composer",
  imports: ['import { ChatComposer } from "@shared/ui-v2/chat-composer";'],
  metadata: { nestable: true, props: { busy, placeholder, value } },
};
