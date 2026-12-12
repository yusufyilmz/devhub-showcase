// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=709-5403
// source=packages/ui/src/navigation/profile-menu/UserMenuTrigger.tsx
// component=UserMenuTrigger

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const layout = instance.getEnum("Layout", {
  Centered: "centered",
  Compact: "compact",
  Full: "full",
});
const showSubtitle = instance.getBoolean("Show subtitle#709:18");

export default {
  example: figma.code`<UserMenuTrigger${renderProp("layout", layout)}${renderProp("showSubtitle", showSubtitle)} initials="AR"${renderProp("name", instance.getString("Name#709:12"))}${renderProp("subtitle", showSubtitle ? instance.getString("Subtitle#709:15") : undefined)} />`,
  id: "mydevstudio-v2-user-menu-trigger",
  imports: ['import { UserMenuTrigger } from "@shared/ui/profile-menu";'],
  metadata: { nestable: true },
};
