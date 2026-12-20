// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=4-6163
// source=public-packages/ui/src/overlays/menu-item/MenuItem.tsx
// component=MenuItem

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("State", {
  default: "default",
  destructive: "destructive",
  disabled: "disabled",
  focus: "focus",
  hover: "hover",
});
const presentation = instance.getEnum("type", { default: "standard", rounded: "rounded" });
const density = instance.getEnum("density", { comfortable: "comfortable", compact: "compact" });

export default {
  example: figma.code`<MenuItem${renderProp("state", state)}${renderProp("presentation", presentation)}${renderProp("density", density)}>{label}</MenuItem>`,
  id: "mydevstudio-v2-profile-menu-item",
  imports: ['import { MenuItem } from "@mydevstudio/ui/menu-item";'],
  metadata: { nestable: true },
};
