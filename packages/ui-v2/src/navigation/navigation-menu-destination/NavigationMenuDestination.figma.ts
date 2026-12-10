// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=775-12541
// source=packages/ui-v2/src/navigation/navigation-menu-destination/NavigationMenuDestination.tsx
// component=NavigationMenuDestination

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const presentation = instance.getEnum("presentation", { prominent: "prominent", quiet: "quiet" });

export default {
  example: figma.code`<NavigationMenuDestination${renderProp("presentation", presentation)} href="#" title="Destination" />`,
  id: "mydevstudio-v2-navigation-menu-destination",
  imports: [
    'import { NavigationMenuDestination } from "@shared/ui-v2/navigation-menu-destination";',
  ],
  metadata: { nestable: true },
};
