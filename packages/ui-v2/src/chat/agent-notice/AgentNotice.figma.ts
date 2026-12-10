// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=994-20615
// source=packages/ui-v2/src/chat/agent-notice/AgentNotice.tsx
// component=AgentNotice

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const type = instance.getEnum("type", { notification: "notification", tip: "tip" });
const showAction = instance.getBoolean("Show action#994:9");

export default {
  example: figma.code`<AgentNotice${renderProp("type", type)}${renderProp("title", instance.getString("Title#994:0"))}${renderProp("message", instance.getString("Message#994:3"))}${renderProp("actionLabel", instance.getString("Action#994:6"))}${renderProp("showAction", showAction)} onAction={openWorkspace} onDismiss={dismiss} />`,
  id: "mydevstudio-v2-agent-notice",
  imports: ['import { AgentNotice } from "@shared/ui-v2/agent-notice";'],
  metadata: { nestable: true },
};
