// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=994-20615
// source=public-packages/ui/src/chat/agent-notice/AgentNotice.tsx
// component=AgentNotice

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const type = instance.getEnum("type", { notification: "notification", tip: "tip" });
const showAction = instance.getBoolean("Show action");

export default {
  example: figma.code`<AgentNotice${renderProp("type", type)}${renderProp("title", instance.getString("Title"))}${renderProp("message", instance.getString("Message"))}${renderProp("actionLabel", instance.getString("Action"))}${renderProp("showAction", showAction)} onAction={openWorkspace} onDismiss={dismiss} />`,
  id: "mydevstudio-v2-agent-notice",
  imports: ['import { AgentNotice } from "@mydevstudio/ui/agent-notice";'],
  metadata: { nestable: true },
};
