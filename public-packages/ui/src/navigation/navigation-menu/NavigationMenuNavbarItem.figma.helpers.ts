import figma from "figma";

export const navbarItemTemplate = {
  id: "mystudio-v2-navigation-menu-navbar-item",
  render(instance: figma.InstanceHandle) {
    const { renderProp } = figma.helpers.react;
    const state = instance.getEnum("state", { active: "active", default: "default" });
    const label = instance.getString("Label");
    const showChevron = instance.getBoolean("Show chevron");

    return {
      example: figma.code`<NavigationMenuNavbarItem label={${JSON.stringify(label)}}${renderProp("active", state === "active")}${renderProp("showChevron", showChevron)} value={${JSON.stringify(label)}} />`,
      imports: ['import { NavigationMenuNavbarItem } from "@mystudio/ui/navigation-menu";'],
      metadata: { nestable: true },
    };
  },
};
