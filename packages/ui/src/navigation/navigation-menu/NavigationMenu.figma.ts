// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=241-4850
// source=packages/ui/src/navigation/navigation-menu/NavigationMenu.tsx
// component=NavigationMenu

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const viewport = instance.getEnum("viewport", { false: "false", true: "true" });

export default {
  example: figma.code`<NavigationMenu aria-label="Main"${renderProp("viewport", viewport === "true")}>${figma.properties.children(["Navbar", "Examples", "Start", "Studio", "Themes", "Sections", "Questions", "About me", "Professional Experience", "Projects & Contributions", "Skills"])}</NavigationMenu>`,
  id: "mydevstudio-v2-navigation-menu",
  imports: ['import { NavigationMenu } from "@shared/ui/navigation-menu";'],
  metadata: { nestable: true },
};
