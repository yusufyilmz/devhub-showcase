// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=868-18656
// source=packages/ui-v2/src/chat/ai-composer/AIComposer.tsx
// component=AIComposer

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("state", {
  error: "error",
  generating: "generating",
  idle: "idle",
  typing: "typing",
});

export default {
  example: figma.code`<AIComposer${renderProp("status", state)}${renderProp("value", state === "idle" ? "" : "Polish the hero copy for my portfolio")} onChange={setValue} onSubmit={submit} onRetry={retry} />`,
  id: "mydevstudio-v2-ai-composer",
  imports: ['import { AIComposer } from "@shared/ui-v2/ai-composer";'],
  metadata: { nestable: true },
};
