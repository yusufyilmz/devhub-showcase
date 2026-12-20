// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=969-20677
// source=public-packages/ui/src/navigation/navigation-menu/NavigationMenuNavbarItem.tsx
// component=NavigationMenuNavbarItem

import figma from "figma";

import { navbarItemTemplate } from "./NavigationMenuNavbarItem.figma.helpers";

export default { id: navbarItemTemplate.id, ...navbarItemTemplate.render(figma.selectedInstance) };
