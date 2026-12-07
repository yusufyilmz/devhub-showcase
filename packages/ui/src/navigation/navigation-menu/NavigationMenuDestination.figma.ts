// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=775-12541
// source=packages/ui/src/navigation/navigation-menu/NavigationMenuPanel.tsx
// component=NavigationMenuDestination

import figma from "figma";

const instance = figma.selectedInstance;
const presentation = instance.getEnum("presentation", { prominent: "prominent", quiet: "quiet" });
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<NavigationMenuDestination href="/templates" icon={icon} title="Templates" description="Start with a complete page."${renderProp("presentation", presentation)} />`,
  id: "mydevstudio-navigation-menu-destination",
  imports: ['import { NavigationMenuDestination } from "@shared/ui/navigation";'],
};
