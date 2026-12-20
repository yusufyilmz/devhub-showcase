// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=951-19276
// source=public-packages/ui/src/navigation/sidebar/NavUser.tsx
// component=NavUser

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const name = instance.getString("Name");
const email = instance.getString("Subtitle");
const state = instance.getEnum("state", { closed: "closed", open: "open" });

export default {
  example: figma.code`<NavUser initials="AL"${renderProp("name", name)}${renderProp("email", email)}${renderProp("defaultOpen", state === "open")} />`,
  id: "mydevstudio-v2-nav-user",
  imports: ['import { NavUser } from "@mydevstudio/ui/sidebar";'],
  metadata: { nestable: true },
};
