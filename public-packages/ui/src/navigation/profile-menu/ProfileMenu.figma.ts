// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=801-14647
// source=public-packages/ui/src/navigation/profile-menu/ProfileMenu.tsx
// component=ProfileMenu

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const viewport = instance.getEnum("Viewport", {
  Desktop: "desktop",
  Mobile: "mobile",
});
const identity = instance.findInstance("Account identity");
const name = identity.type === "INSTANCE" ? identity.getString("Name") : undefined;
const handle =
  identity.type === "INSTANCE" && identity.getBoolean("Show subtitle")
    ? identity.getString("Subtitle")
    : undefined;
const initials =
  identity.type === "INSTANCE"
    ? identity.findText("Initials text", { traverseInstances: true })
    : undefined;
const initialsProp =
  initials?.type === "TEXT"
    ? renderProp("initials", initials.textContent)
    : figma.code` initials={initials}`;
const nameProp = name ? renderProp("name", name) : figma.code` name={name}`;

export default {
  example: figma.code`<ProfileMenu presentation="panel"${renderProp("viewport", viewport)}${initialsProp}${nameProp}${renderProp("handle", handle)}>{/* menu items */}</ProfileMenu>`,
  id: "mydevstudio-v2-profile-menu",
  imports: ['import { ProfileMenu } from "@mydevstudio/ui/profile-menu";'],
  metadata: { nestable: true },
};
