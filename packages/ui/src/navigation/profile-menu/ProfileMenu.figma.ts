// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=801-14647
// source=packages/ui/src/navigation/profile-menu/ProfileMenu.tsx
// component=ProfileMenu

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const viewport = instance.getEnum("Viewport", {
  Desktop: "desktop",
  Mobile: "mobile",
});

export default {
  example: figma.code`<ProfileMenu presentation="panel"${renderProp("viewport", viewport)} initials="YY"${renderProp("name", instance.getString("Name#801:36"))}${renderProp("handle", instance.getString("Handle#801:39"))}>{/* menu items */}</ProfileMenu>`,
  id: "mydevstudio-v2-profile-menu",
  imports: ['import { ProfileMenu } from "@shared/ui/profile-menu";'],
  metadata: { nestable: true },
};
