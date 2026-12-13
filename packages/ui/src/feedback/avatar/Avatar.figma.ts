// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=216-2706
// source=packages/ui/src/feedback/avatar/Avatar.tsx
// component=Avatar

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const size = instance.getEnum("size", {
  default: "default",
  lg: "lg",
  profile: "profile",
  "profile-lg": "profile-lg",
  sm: "sm",
});
const showBadge = instance.getBoolean("Show badge#216:7");
const image = instance.getEnum("appearance", { fallback: false, image: true });

export default {
  example: figma.code`<Avatar${renderProp("size", size)}${renderProp("initials", instance.getString("Initials#216:0"))}${renderProp("showBadge", showBadge)}${image ? figma.code` src="/avatar.jpg" alt=""` : ""} />`,
  id: "mydevstudio-v2-avatar",
  imports: ['import { Avatar } from "@shared/ui/avatar";'],
  metadata: { nestable: true },
};
