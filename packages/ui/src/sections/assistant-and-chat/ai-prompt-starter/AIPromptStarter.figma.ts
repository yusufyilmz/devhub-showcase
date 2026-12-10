// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1928-1673
// source=packages/ui/src/sections/assistant-and-chat/ai-prompt-starter/AIPromptStarter.tsx
// component=AIPromptStarter

import figma from "figma";

const instance = figma.selectedInstance;
const title = instance.findText("What would you like to create?");
const composer = instance.findInstance("Shared ChatComposer");
const field = composer.type === "INSTANCE" && composer.findInstance("Message field");
const badge = composer.type === "INSTANCE" && composer.findInstance("Context badge");
const badgeLabel = badge && badge.type === "INSTANCE" && badge.findText("Label");
const hint = composer.type === "INSTANCE" && composer.findText("Hint");
const key = composer.type === "INSTANCE" && composer.findText("Key");
const suggestions = instance
  .findLayers((layer) => layer.type === "INSTANCE" && layer.name === "MyDevStudio / Chip")
  .flatMap((chip) => {
    if (chip.type !== "INSTANCE") return [];
    const label = chip.findText("Label");
    return label.type === "TEXT"
      ? [{ id: chip.id, label: label.textContent, prompt: label.textContent }]
      : [];
  });
const props = {
  badgeLabel: badgeLabel && badgeLabel.type === "TEXT" ? badgeLabel.textContent : "Studio",
  hint:
    hint && hint.type === "TEXT" && key && key.type === "TEXT"
      ? `${key.textContent} ${hint.textContent}`
      : undefined,
  placeholder: field && field.type === "INSTANCE" ? field.getString("Text") : "",
  suggestions,
  suggestionsLabel: "Prompt starters",
  title: title.type === "TEXT" ? title.textContent : "",
};

export default {
  example: figma.code`<AIPromptStarter {...${JSON.stringify(props, null, 2)}} value={message} onChange={setMessage} onSubmit={handleSubmit} />`,
  id: "mydevstudio-section-ai-prompt-starter",
  imports: ['import { AIPromptStarter } from "@shared/ui/sections/assistant-and-chat";'],
  metadata: { nestable: true },
};
