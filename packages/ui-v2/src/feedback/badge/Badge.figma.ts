// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=199-2260
// source=packages/ui-v2/src/feedback/badge/Badge.tsx
// component=Badge

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const variant = instance.getEnum("Type", {
  default: "default",
  destructive: "destructive",
  ghost: "ghost",
  link: "link",
  outline: "outline",
  secondary: "secondary",
});

export default {
  example: figma.code`<Badge${renderProp("variant", variant)}>${instance.getString("Label#199:12")}</Badge>`,
  id: "mydevstudio-v2-badge",
  imports: ['import { Badge } from "@shared/ui-v2/badge";'],
  metadata: { nestable: true },
};
