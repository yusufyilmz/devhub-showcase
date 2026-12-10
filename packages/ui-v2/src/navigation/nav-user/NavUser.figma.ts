// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=951-19276
// source=packages/ui-v2/src/navigation/nav-user/NavUser.tsx
// component=NavUser

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const name = instance.getString("Name#951:34");
const email = instance.getString("Subtitle#951:37");
const state = instance.getEnum("state", { closed: "closed", open: "open" });

export default {
  example: figma.code`<NavUser initials="AL"${renderProp("name", name)}${renderProp("email", email)}${renderProp("defaultOpen", state === "open")} />`,
  id: "mydevstudio-v2-nav-user",
  imports: ['import { NavUser } from "@shared/ui-v2/nav-user";'],
  metadata: { nestable: true },
};
