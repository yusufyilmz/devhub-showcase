// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1928-1672
// source=packages/ui/src/sections/assistant-and-chat/chat-welcome/ChatWelcome.tsx
// component=ChatWelcome

import figma from "figma";

const instance = figma.selectedInstance;
const context = instance.getEnum("Context", { Studio: "studio", Visitor: "visitor" });
const visitor = context === "visitor";
const texts = instance.findLayers((layer) => layer.type === "TEXT", { traverseInstances: true });

function text(name: string, index = 0) {
  const match = texts.filter((layer) => layer.type === "TEXT" && layer.name === name)[index];
  return match?.type === "TEXT" ? match.textContent : undefined;
}

const suggestions = visitor
  ? [
      { icon: "layout", prompt: "What projects are featured?" },
      { icon: "lines", prompt: "What experience is listed?" },
      { icon: "pen", prompt: "Which skills are highlighted?" },
    ]
  : [
      {
        detail: "Find the right words.",
        icon: "pen",
        prompt: "Help me refine my professional summary.",
        title: "Refine my summary",
      },
      {
        detail: "Make the work shine.",
        icon: "lines",
        prompt: "Help me make my project descriptions clearer.",
        title: "Polish project copy",
      },
      {
        detail: "Bring it all together.",
        icon: "layout",
        prompt: "Help me organize my portfolio.",
        title: "Organize my portfolio",
      },
    ];
const starters = suggestions.map((item, index) => ({
  ...item,
  detail: visitor
    ? text("Detail", index)
    : "detail" in item
      ? text(String(item.detail))
      : undefined,
  title: visitor
    ? text("Title", index + 1)
    : "title" in item
      ? text(String(item.title))
      : undefined,
}));
const content = {
  badge: text("Label"),
  description: text(visitor ? "Description" : "A creative partner for your corner of the web."),
  eyebrow: text(visitor ? "Assistant eyebrow" : "Studio Assistant"),
  note: visitor
    ? text("Note")
    : [text("Preview mode"), text("Nothing is published.")].filter(Boolean).join(" · "),
  placeholder: text("Field text"),
  starters,
  startersLabel: text(visitor ? "Heading" : "Or try a starter"),
  title: text(visitor ? "Title" : "Where would you")?.trim(),
  titleAccent: text(visitor ? "Accent title" : "like to start?"),
};

export default {
  example: figma.code`<ChatWelcome context="${context}" content={${JSON.stringify(content, null, 2)}} composer={composer} />`,
  id: "mydevstudio-section-chat-welcome",
  imports: ['import { ChatWelcome } from "@shared/ui/sections/assistant-and-chat";'],
  metadata: { nestable: true },
};
