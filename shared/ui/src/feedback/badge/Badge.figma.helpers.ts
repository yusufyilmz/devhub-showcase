import figma from "figma";

export const badgeTemplate = {
  id: "mydevstudio-v2-badge",
  render(instance: figma.InstanceHandle) {
    const { renderProp } = figma.helpers.react;
    const variant = instance.getEnum("Type", {
      default: "default",
      destructive: "destructive",
      ghost: "ghost",
      link: "link",
      outline: "outline",
      secondary: "secondary",
    });

    return {
      example: figma.code`<Badge${renderProp("variant", variant)}>${instance.getString("Label")}</Badge>`,
      imports: ['import { Badge } from "@mydevstudio/ui/badge";'],
      metadata: { nestable: true },
    };
  },
};
