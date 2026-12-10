// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=775-12600
// source=packages/ui-v2/src/navigation/navigation-menu-panel/NavigationMenuPanel.tsx
// component=NavigationMenuPanel

import figma from "figma";

export default {
  example: figma.code`<NavigationMenuPanel>{${figma.children("Destinations")}}</NavigationMenuPanel>`,
  id: "mydevstudio-v2-navigation-menu-panel",
  imports: ['import { NavigationMenuPanel } from "@shared/ui-v2/navigation-menu-panel";'],
  metadata: { nestable: true },
};
