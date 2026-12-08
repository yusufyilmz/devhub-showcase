// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=709-5403
// source=packages/ui/src/navigation/profile-menu/ProfileMenu.tsx
// component=ProfileMenu trigger and identity

import figma from "figma";

const instance = figma.selectedInstance;
const layout = instance.getEnum("Layout", {
  Centered: "centered",
  Compact: "compact",
  Full: "full",
});
const { renderProp } = figma.helpers.react;
const title = instance.getString("Name") ?? "Alex Rivera";
const subtitle = instance.getString("Subtitle");
const identity = figma.code` initials="AR"${renderProp("title", title)}${renderProp("subtitle", subtitle)}`;

export default {
  example:
    layout === "centered"
      ? figma.code`<ProfileMenuIdentity${identity} />`
      : figma.code`<ProfileMenu groups={groups}${identity}${renderProp("layout", layout)} />`,
  id: "mydevstudio-user-menu-trigger",
  imports: ['import { ProfileMenu, ProfileMenuIdentity } from "@shared/ui/navigation";'],
};
