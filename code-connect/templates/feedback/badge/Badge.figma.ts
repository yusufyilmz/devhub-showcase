// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=199-2260
// source=packages/ui/src/core/badge.tsx
// component=Badge

import figma from "figma";

const instance = figma.selectedInstance;
const variant = instance.getEnum("variant", {
  default: "default",
  destructive: "destructive",
  ghost: "ghost",
  link: "link",
  outline: "outline",
  secondary: "secondary",
});
const label = instance.getString("Label") ?? "";
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<Badge${renderProp("variant", variant)}>{${JSON.stringify(label)}}</Badge>`,
  id: "mydevstudio-badge",
  imports: ['import { Badge } from "@shared/ui/badge";'],
};
