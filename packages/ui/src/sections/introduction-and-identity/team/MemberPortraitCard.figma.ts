// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=359-16620
// source=packages/ui/src/sections/introduction-and-identity/team/MemberPortraitCard.tsx
// component=MemberPortraitCard

import figma from "figma";

const instance = figma.selectedInstance;
const props = {
  bio: instance.getString("Bio"),
  initials: instance.getString("Initials"),
  name: instance.getString("Name"),
  role: instance.getString("Role"),
};

export default {
  example: figma.code`<MemberPortraitCard {...${JSON.stringify(props, null, 2)}} />`,
  id: "mydevstudio-catalog-member-portrait-card",
  imports: ['import { MemberPortraitCard } from "@shared/ui/sections/introduction-and-identity";'],
  metadata: { nestable: true },
};
