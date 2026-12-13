// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=118-856
// source=packages/ui/src/actions/button/Button.tsx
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
  "icon-control": "icon-control",
  "icon-lg": "icon-lg",
  "icon-sm": "icon-sm",
  "icon-xs": "icon-xs",
  lg: "lg",
  sm: "sm",
  xs: "xs",
});
const disabled = instance.getEnum("disabled", { false: false, true: true });
const iconControl = size === "icon-control";
const iconOnly = size?.startsWith("icon");
const label = iconControl ? "Add project" : instance.getString("Label#118:0");
const iconSwap =
  iconOnly || instance.getBoolean("Show icon#118:194")
    ? instance.getInstanceSwap("Icon#118:97")
    : undefined;
const iconInstance = iconControl
  ? instance.findInstance(variant === "default" ? "Token icon / onPrimary" : "Token icon / ink")
  : iconSwap;
const icon =
  iconInstance?.type === "INSTANCE" && iconInstance.hasCodeConnect()
    ? iconInstance.executeTemplate().example
    : undefined;
const fallbackIcon = iconOnly && !icon;

export default {
  example: figma.code`<Button${renderProp("presentation", iconControl ? "icon" : undefined)}${renderProp("variant", variant)}${renderProp("size", iconControl ? undefined : size)}${renderProp("disabled", disabled)}${renderProp("aria-label", iconOnly ? label : undefined)}>${icon ?? (fallbackIcon ? figma.code`<Plus aria-hidden="true" />` : "")}${iconOnly ? "" : label}</Button>`,
  id: "mydevstudio-v2-button",
  imports: [
    'import { Button } from "@shared/ui/button";',
    ...(fallbackIcon ? ['import { Plus } from "lucide-react";'] : []),
  ],
  metadata: { nestable: true },
};
