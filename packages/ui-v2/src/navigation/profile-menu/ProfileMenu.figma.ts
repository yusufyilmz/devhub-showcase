// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=801-14647
// source=packages/ui-v2/src/navigation/profile-menu/ProfileMenu.tsx
// component=ProfileMenu

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const viewport = instance.getEnum("Viewport", {
  Desktop: "desktop",
  Mobile: "mobile",
});

export default {
  example: figma.code`<ProfileMenu${renderProp("viewport", viewport)} initials="YY" name=${instance.getString("Name")} handle=${instance.getString("Handle")}>{/* menu items */}</ProfileMenu>`,
  id: "mydevstudio-v2-profile-menu",
  imports: ['import { ProfileMenu } from "@shared/ui-v2/profile-menu";'],
  metadata: { nestable: true },
};
