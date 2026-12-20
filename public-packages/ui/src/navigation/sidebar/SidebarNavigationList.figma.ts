// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=951-19426
// source=public-packages/ui/src/navigation/sidebar/SidebarNavigationList.tsx
// component=SidebarNavigationList

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const preset = instance.getEnum("preset", {
  documents: "Documents",
  projects: "Projects",
  secondary: "secondary",
});

export default {
  example:
    preset === "secondary"
      ? figma.code`<SidebarNavigationList as="ul" items={items} />`
      : figma.code`<SidebarNavigationList${renderProp("label", preset)} items={items} />`,
  id: "mydevstudio-v2-nav-projects",
  imports: ['import { SidebarNavigationList } from "@mydevstudio/ui/sidebar";'],
  metadata: { nestable: true },
};
