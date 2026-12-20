import figma from "figma";

export const quickLinkTemplate = {
  id: "mydevstudio-v2-quick-link-item",
  render(instance: figma.InstanceHandle) {
    const { renderProp } = figma.helpers.react;
    const disabled = instance.getEnum("state", {
      default: false,
      disabled: true,
      focus: false,
      hover: false,
    });
    const showDescription = instance.getBoolean("Show description");

    return {
      example: figma.code`<QuickLinkItem${renderProp("disabled", disabled)}${renderProp("description", showDescription ? instance.getString("Description") : undefined)}${renderProp("title", instance.getString("Title"))} href="#" />`,
      imports: ['import { QuickLinkItem } from "@mydevstudio/ui/quick-links";'],
      metadata: { nestable: true },
    };
  },
};
