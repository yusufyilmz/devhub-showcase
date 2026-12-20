// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=998-21007
// source=public-packages/ui/src/chat/chat-window/ChatWindow.tsx
// component=ChatWindow

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const context = instance.getEnum("context", { portfolio: "portfolio", studio: "studio" });
const state = instance.getEnum("state", { conversation: "conversation", empty: "empty" });
const started = state === "conversation";

function text(name: string) {
  const layer = instance.findText(name);
  return layer.type === "TEXT" ? layer.textContent : undefined;
}

const noteLayer = instance.findInstance("Chat privacy note");
const note = noteLayer.type === "INSTANCE" ? noteLayer.getString("Note") : undefined;
const composerLayer = instance.findInstance("Chat composer");
const messageField =
  composerLayer.type === "INSTANCE" ? composerLayer.findInstance("Message field") : undefined;
const placeholder = messageField?.type === "INSTANCE" ? messageField.getString("Text") : undefined;
const composer = placeholder
  ? figma.code` composer={{ ...composer, placeholder: ${JSON.stringify(placeholder)} }}`
  : figma.code` composer={composer}`;
const starters = !started ? figma.code` starters={starters}` : undefined;
const thread = started ? figma.code`>{messages}</ChatWindow>` : " />";

export default {
  example: figma.code`<ChatWindow${renderProp("context", context)}${renderProp("started", started || undefined)}${started ? figma.code` title={title}` : renderProp("title", text("Title"))}${renderProp("titleAccent", text("Accent title"))}${renderProp("eyebrow", text("Assistant eyebrow"))}${renderProp("description", text("Description"))}${renderProp("note", note)}${composer}${starters}${thread}`,
  id: "mydevstudio-v2-chat-window",
  imports: ['import { ChatWindow } from "@mydevstudio/ui/chat-window";'],
  metadata: { nestable: true },
};
