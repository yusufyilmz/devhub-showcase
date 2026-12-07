// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=713-5815
// source=packages/ui/src/navigation/footer/Footer.tsx
// component=Footer

import figma from "figma";

const instance = figma.selectedInstance;
const context = instance.getEnum("Context", { Portfolio: "user", Public: "platform" });

export default {
  example: figma.code`${context === "user" ? figma.code`<Footer profile={profile} explore={explore} />` : figma.code`<Footer groups={groups} />`}`,
  id: "mydevstudio-footer",
  imports: ['import { Footer } from "@shared/ui/navigation";'],
};
