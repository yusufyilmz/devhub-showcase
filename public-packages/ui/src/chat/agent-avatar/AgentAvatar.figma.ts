// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=993-20618
// source=public-packages/ui/src/chat/agent-avatar/AgentAvatar.tsx
// component=AgentAvatar

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const agent = instance.getEnum("agent", {
  fitness: "fitness",
  portfolio: "portfolio",
  studio: "studio",
});
const activity = instance.getEnum("activity", {
  error: "error",
  happy: "happy",
  idle: "idle",
  listening: "listening",
  thinking: "thinking",
  writing: "writing",
});

export default {
  example: figma.code`<AgentAvatar${renderProp("agent", agent)}${renderProp("activity", activity)} />`,
  id: "mydevstudio-v2-agent-avatar",
  imports: ['import { AgentAvatar } from "@mydevstudio/ui/agent-avatar";'],
  metadata: { nestable: true },
};
