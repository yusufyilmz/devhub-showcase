// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=13-764
// source=packages/ui/src/navigation/navigation-menu/navigation-menu.tsx
// component=NavigationMenu

import figma from "figma";

import { firstText, instances, join, jsxText } from "../../../code-connect/shadcn/layers";

const entries = instances(figma.selectedInstance, "navigation menu item");
const defaultLabels = ["Getting started", "Components", "Documentation"];
const sections = entries.map((entry, index) => ({
  active: entry.getPropertyValue("state") === "selected",
  dropdown: entry.getPropertyValue("type") === "dropdown",
  label: firstText(entry, defaultLabels[index] ?? `Section ${index + 1}`),
}));
const { renderProp } = figma.helpers.react;
const items = join(
  sections.map(({ label, dropdown, active }, index) => {
    const link = figma.code`<NavigationMenuLink href={hrefs[${index}]}${renderProp("active", active)}>${jsxText(label)}</NavigationMenuLink>`;
    const content = dropdown
      ? figma.code`
    <NavigationMenuTrigger>${jsxText(label)}</NavigationMenuTrigger>
    <NavigationMenuContent>${link}</NavigationMenuContent>
  `
      : link;
    return figma.code`<NavigationMenuItem>${content}</NavigationMenuItem>`;
  }),
);

export default {
  example: figma.code`
    function FoundationNavigation({ hrefs }) {
      return (
        <NavigationMenu><NavigationMenuList>${items}</NavigationMenuList></NavigationMenu>
      );
    }
  `,
  id: "shadcn-foundation-navigation-menu",
  imports: [
    'import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from "@shared/ui/navigation/navigation-menu";',
  ],
};
