// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=241-4850
// source=packages/ui/src/navigation/navigation-menu/navigation-menu.tsx
// component=NavigationMenu

import figma from "figma";

const instance = figma.selectedInstance;
const viewport = instance.getEnum("viewport", { false: false, true: undefined });
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<NavigationMenu${renderProp("viewport", viewport)}><NavigationMenuList><NavigationMenuItem><NavigationMenuTrigger>Product</NavigationMenuTrigger><NavigationMenuContent><NavigationMenuLink href="/templates">Templates</NavigationMenuLink></NavigationMenuContent></NavigationMenuItem></NavigationMenuList></NavigationMenu>`,
  id: "mydevstudio-navigation-menu",
  imports: [
    'import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@shared/ui/navigation";',
  ],
};
