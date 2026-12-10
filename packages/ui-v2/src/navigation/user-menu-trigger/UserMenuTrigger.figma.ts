// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=709-5403
// source=packages/ui-v2/src/navigation/user-menu-trigger/UserMenuTrigger.tsx
// component=UserMenuTrigger

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const layout = instance.getEnum("Layout", {
  Centered: "centered",
  Compact: "compact",
  Full: "full",
});
const showSubtitle = instance.getBoolean("Show subtitle");

export default {
  example: figma.code`<UserMenuTrigger${renderProp("layout", layout)}${renderProp("showSubtitle", showSubtitle)} initials="AR" name=${instance.getString("Name")} subtitle=${instance.getString("Subtitle")} />`,
  id: "mydevstudio-v2-user-menu-trigger",
  imports: ['import { UserMenuTrigger } from "@shared/ui-v2/user-menu-trigger";'],
  metadata: { nestable: true },
};
