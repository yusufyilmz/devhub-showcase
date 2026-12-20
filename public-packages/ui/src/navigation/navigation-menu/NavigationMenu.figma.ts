// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=241-4850
// source=public-packages/ui/src/navigation/navigation-menu/NavigationMenu.tsx
// component=NavigationMenu

import figma from "figma";

import { nestedExample } from "../../utils/nested-example.figma.helpers";
import { navbarItemTemplate } from "./NavigationMenuNavbarItem.figma.helpers";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const viewport = instance.getEnum("viewport", { false: "false", true: "true" });

const items = instance.findConnectedInstances(
  (item) => item.codeConnectId() === navbarItemTemplate.id,
  { traverseInstances: false },
);
const children = items.flatMap((item) =>
  item.type === "INSTANCE" ? nestedExample(item, navbarItemTemplate) : [],
);
export default {
  example: figma.code`<NavigationMenu aria-label="Main"${renderProp("viewport", viewport === "true")}>${children}</NavigationMenu>`,
  id: "mydevstudio-v2-navigation-menu",
  imports: ['import { NavigationMenu } from "@mydevstudio/ui/navigation-menu";'],
  metadata: { nestable: true },
};
