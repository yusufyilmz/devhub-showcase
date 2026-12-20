// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=994-20637
// source=public-packages/ui/src/chat/agent-companion/AgentCompanion.tsx
// component=AgentCompanion

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const agent = instance.getEnum("agent", {
  fitness: "fitness",
  portfolio: "portfolio",
  studio: "studio",
});
const placement = instance.getEnum("placement", {
  composer: "composer",
  floating: "floating",
  inline: "inline",
});
const notice = instance.getEnum("notice", { none: "none", shown: "shown" });

export default {
  example: figma.code`<AgentCompanion${renderProp("agent", agent)}${renderProp("placement", placement)} onOpen={openAssistant}${notice === "shown" ? figma.code` notice={<AgentNotice title="Your private workspace" />}` : ""} />`,
  id: "mydevstudio-v2-agent-companion",
  imports: ['import { AgentCompanion } from "@mydevstudio/ui/agent-companion";'],
  metadata: { nestable: true },
};
