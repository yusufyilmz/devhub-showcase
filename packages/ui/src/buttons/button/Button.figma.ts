// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=118-856
// source=packages/ui/src/buttons/button/Button.tsx
// component=Button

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
const disabled = instance.getEnum("disabled", { false: false, true: true });
const label = instance.getString("Label") ?? "";
const labelCode = label ? figma.code`{${JSON.stringify(label)}}` : null;
const icon = instance.getBoolean("Show icon") ? instance.getInstanceSwap("Icon") : undefined;
const iconCode = icon?.type === "INSTANCE" ? icon.executeTemplate().example : null;
const { renderProp } = figma.helpers.react;
const props = figma.code`${renderProp("variant", variant)}${renderProp("size", size)}${renderProp("disabled", disabled)}`;

export default {
  example: figma.code`<Button${props}>${iconCode}${labelCode}</Button>`,
  id: "mydevstudio-button",
  imports: ['import { Button } from "@shared/ui/button";'],
};
