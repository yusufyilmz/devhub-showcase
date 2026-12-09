// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1021-4913
// source=packages/ui/src/sections/assistant-and-chat/assistant-conversation/AssistantConversation.tsx
// component=AssistantConversation

import figma from "figma";

const instance = figma.selectedInstance;

const context = instance.getEnum("Context", { Owner: "owner", Visitor: "visitor" });
const badge = instance.findInstance("MyDevStudio / Badge");
const win = instance.findInstance("Shared ChatWindow");
const contextLabel = badge.type === "INSTANCE" ? badge.getString("Label") : "";
const composer = win.type === "INSTANCE" ? win.findInstance("Chat composer") : undefined;
const field = composer?.type === "INSTANCE" ? composer.findInstance("Message field") : undefined;
const placeholder = field?.type === "INSTANCE" ? field.getString("Text") : undefined;
const n = win.type === "INSTANCE" ? win.findInstance("Chat privacy note") : undefined;
const note = n?.type === "INSTANCE" ? n.getString("Note") : undefined;
function example() {
  if (context === "visitor") {
    const text = (name: string) => {
      const t = win.type === "INSTANCE" ? win.findText(name) : undefined;
      return t?.type === "TEXT" ? t.textContent : undefined;
    };
    const list = win.type === "INSTANCE" ? win.findInstance("Starter suggestions") : undefined;
    const starters = ["Featured projects", "Experience", "Skills"].map((name, index) => {
      const part = list?.type === "INSTANCE" ? list.findInstance(name) : undefined;
      const title = part?.type === "INSTANCE" ? part.findText("Title") : undefined;
      const detail = part?.type === "INSTANCE" ? part.findText("Detail") : undefined;
      const prompt = title?.type === "TEXT" ? title.textContent : name;
      return {
        detail: detail?.type === "TEXT" ? detail.textContent : "",
        icon: ["layout", "lines", "pen"][index],
        prompt,
        title: prompt,
      };
    });
    const heading = list?.type === "INSTANCE" ? list.findText("Heading") : undefined;
    const content = {
      description: text("Description"),
      eyebrow: text("Assistant eyebrow"),
      note,
      placeholder,
      starters,
      startersLabel: heading?.type === "TEXT" ? heading.textContent : undefined,
      title: text("Title"),
      titleAccent: text("Accent title"),
    };
    return figma.code`<AssistantConversation contextLabel={${JSON.stringify(contextLabel)}} label="Assistant conversation" messages={[]} welcome={{content:${JSON.stringify(content, null, 2)}}} composer={composer} />`;
  }
  const bubbles =
    win.type === "INSTANCE"
      ? win.findLayers(
          (layer) => layer.type === "INSTANCE" && layer.name === "MyDevStudio / ChatBubble",
        )
      : [];
  const messages = bubbles.flatMap((b) =>
    b.type === "INSTANCE"
      ? [
          {
            id: b.id,
            role: b.getEnum("variant", { received: "assistant", sent: "user" }),
            text: b.getString("Message"),
          },
        ]
      : [],
  );
  const typing =
    win.type === "INSTANCE" && win.findInstance("MyDevStudio / ChatTyping").type === "INSTANCE";
  const props = { contextLabel, label: "Assistant conversation", messages, note, typing };
  return figma.code`<AssistantConversation {...${JSON.stringify(props, null, 2)}} composer={{ ...composer, placeholder: ${JSON.stringify(placeholder ?? "")} }} />`;
}
export default {
  example: example(),
  id: "mydevstudio-sections-assistant-conversation",
  imports: ['import { AssistantConversation } from "@shared/ui/sections/assistant-and-chat";'],
  metadata: { nestable: true },
};
