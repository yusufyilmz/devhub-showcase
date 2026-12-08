// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=709-5403
// source=packages/ui/src/navigation/profile-menu/ProfileMenu.tsx
// component=ProfileMenu trigger

import figma from "figma";

const instance = figma.selectedInstance;
const layout = instance.getEnum("Layout", {
  Centered: undefined,
  Compact: "compact",
  Full: "full",
});
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<ProfileMenu groups={groups} initials="AR" title="Alex Rivera" subtitle="Pro plan"${renderProp("layout", layout)} />`,
  id: "mydevstudio-user-menu-trigger",
  imports: ['import { ProfileMenu } from "@shared/ui/navigation";'],
};
