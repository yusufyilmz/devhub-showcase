// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=951-19218
// source=packages/ui-v2/src/navigation/team-switcher/TeamSwitcher.tsx
// component=TeamSwitcher

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const name = instance.getString("Name#951:28");
const plan = instance.getString("Subtitle#951:31");
const state = instance.getEnum("state", { closed: "closed", open: "open" });

export default {
  example: figma.code`<TeamSwitcher logo="S"${renderProp("name", name)}${renderProp("plan", plan)}${renderProp("defaultOpen", state === "open")} />`,
  id: "mydevstudio-v2-team-switcher",
  imports: ['import { TeamSwitcher } from "@shared/ui-v2/team-switcher";'],
  metadata: { nestable: true },
};
