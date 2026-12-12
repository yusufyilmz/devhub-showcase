// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=118-856
// source=packages/ui-v2/src/actions/button/Button.tsx
// component=Button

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
const size = instance.getEnum("size", {
  default: "default",
  icon: "icon",
  "icon-lg": "icon-lg",
  "icon-sm": "icon-sm",
  "icon-xs": "icon-xs",
  lg: "lg",
  sm: "sm",
  xs: "xs",
});
const disabled = instance.getBoolean("disabled");
const swap = (name: string, enabled = true) => {
  const handle = enabled ? instance.getInstanceSwap(name) : undefined;
  return handle?.type === "INSTANCE" ? handle.executeTemplate().example : undefined;
};
const icon = swap("Icon", instance.getBoolean("Show icon"));

export default {
  example: figma.code`<Button${renderProp("variant", variant)}${renderProp("size", size)}${renderProp("disabled", disabled)}>${icon}${instance.getString("Label")}</Button>`,
  id: "mydevstudio-v2-button",
  imports: ['import { Button } from "@shared/ui-v2/button";'],
  metadata: { nestable: true },
};
