// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=868-18656
// source=packages/ui/src/editors/ai-composer/AIComposer.tsx
// component=AIComposer

import figma from "figma";

const instance = figma.selectedInstance;
const state = instance.getEnum("state", {
  error: "error",
  generating: "generating",
  idle: "idle",
  typing: "typing",
});
const { renderProp } = figma.helpers.react;
const props = figma.code`${renderProp("state", state)}`;

export default {
  example: figma.code`<AIComposer${props} contexts={contexts} selectedContext="Studio" value="" />`,
  id: "mydevstudio-ai-composer",
  imports: ['import { AIComposer } from "@shared/ui/editors";'],
};
