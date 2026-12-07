// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=8-325
// source=packages/ui/src/navigation/menubar/menubar.tsx
// component=Menubar

import figma from "figma";

import { firstText, instances, join, jsxText } from "../../../code-connect/shadcn/layers";

const menus = instances(figma.selectedInstance, "menubar item");
const defaultLabels = ["File", "Edit", "View", "Profile"];
const actions = [["New tab", "Print"], ["Undo", "Redo"], ["Zoom in", "Zoom out"], ["Reload"]];

export default {
  example: figma.code`
    <Menubar>
      ${join(
        menus.map(
          (menu, index) => figma.code`
        <MenubarMenu>
          <MenubarTrigger>${jsxText(firstText(menu, defaultLabels[index] ?? `Menu ${index + 1}`))}</MenubarTrigger>
          <MenubarContent>${join((actions[index] ?? ["Open"]).map((action) => figma.code`<MenubarItem>${jsxText(action)}</MenubarItem>`))}</MenubarContent>
        </MenubarMenu>
      `,
        ),
      )}
    </Menubar>
  `,
  id: "shadcn-foundation-menubar",
  imports: [
    'import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarTrigger } from "@shared/ui/navigation/menubar";',
  ],
};
