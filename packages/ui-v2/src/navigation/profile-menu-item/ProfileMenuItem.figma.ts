// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=801-14596
// source=packages/ui-v2/src/navigation/profile-menu-item/ProfileMenuItem.tsx
// component=ProfileMenuItem

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("State", {
  Default: "default",
  Destructive: "destructive",
  Disabled: "disabled",
  Focus: "focus",
  Hover: "hover",
});
const density = instance.getEnum("Density", {
  Comfortable: "comfortable",
  Compact: "compact",
});
const showIcon = instance.getBoolean("Show icon");

export default {
  example: figma.code`<ProfileMenuItem${renderProp("state", state)}${renderProp("density", density)}${renderProp("showIcon", showIcon)} href="#">${instance.getString("Label")}</ProfileMenuItem>`,
  id: "mydevstudio-v2-profile-menu-item",
  imports: ['import { ProfileMenuItem } from "@shared/ui-v2/profile-menu-item";'],
  metadata: { nestable: true },
};
