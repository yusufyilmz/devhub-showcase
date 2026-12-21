import figma from "figma";

export const badgeTemplate = {
  id: "mystudio-v2-badge",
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
      imports: ['import { Badge } from "@mystudio/ui/badge";'],
      metadata: { nestable: true },
    };
  },
};
