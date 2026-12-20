// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=775-12600
// source=public-packages/ui/src/navigation/navigation-menu/NavigationMenuPanel.tsx
// component=NavigationMenuPanel

import figma from "figma";

export default {
  example: figma.code`<NavigationMenuPanel>${figma.properties.children(["Destinations", "Resources", "Featured template"])}</NavigationMenuPanel>`,
  id: "mydevstudio-v2-navigation-menu-panel",
  imports: ['import { NavigationMenuPanel } from "@mydevstudio/ui/navigation-menu";'],
  metadata: { nestable: true },
};
