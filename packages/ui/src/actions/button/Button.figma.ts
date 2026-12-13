// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=118-1103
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
  primary: "primary",
  secondary: "secondary",
  subtle: "subtle",
  text: "text",
  unstyled: "unstyled",
});
const size = instance.getEnum("size", {
  default: "default",
  icon: "icon",
  "icon-control": "icon-control",
  "icon-lg": "icon-lg",
  "icon-sm": "icon-sm",
  "icon-xs": "icon-xs",
  lg: "lg",
  md: "md",
  sm: "sm",
  xl: "xl",
  xs: "xs",
});
const iconControl = size === "icon-control";
const iconOnly = size?.startsWith("icon");
const disabled = instance.getEnum("disabled", { false: false, true: true });
const loading = instance.getEnum("loading", { false: false, true: true });
const swap = (name: string, enabled = true) => {
  const handle = enabled ? instance.getInstanceSwap(name) : undefined;
  return handle?.type === "INSTANCE" ? handle.executeTemplate().example : undefined;
};
const startIcon = swap(
  "startIcon#118:353",
  iconOnly || instance.getBoolean("Show start icon#118:415"),
);
const endIcon = swap("endIcon#118:384", instance.getBoolean("Show end icon#118:446"));
const fallbackIcon = iconOnly && !startIcon;

const appearanceLayer = instance.getInstanceSwap("Appearance#2619:0");
const appearance =
  appearanceLayer?.type === "INSTANCE"
    ? appearanceLayer.getEnum("Appearance", {
        Aurora: "aurora",
        Classic: "classic",
        Glass: "glass",
        Luminous: "luminous",
        Signature: "signature",
      })
    : undefined;
const effectLayer = instance.getInstanceSwap("Effect#2619:121");
const effect =
  effectLayer?.type === "INSTANCE"
    ? effectLayer.getEnum("Effect", { None: "none", Shimmer: "shimmer", Spotlight: "spotlight" })
    : undefined;

export default {
  example: figma.code`<Button${renderProp("presentation", iconControl ? "icon" : undefined)}${renderProp("variant", variant)}${renderProp("size", iconControl ? undefined : size)}${renderProp("aria-label", iconOnly ? "Add project" : undefined)}${renderProp("appearance", appearance)}${renderProp("effect", effect)}${renderProp("disabled", disabled)}${renderProp("loading", loading)}${renderProp("loadingLabel", loading ? instance.getString("Loading label#118:322") : undefined)}${startIcon && !iconOnly ? figma.code` startIcon={${startIcon}}` : ""}${endIcon ? figma.code` endIcon={${endIcon}}` : ""}>${iconOnly ? (startIcon ?? figma.code`<Plus aria-hidden="true" />`) : instance.getString("Label#118:291")}</Button>`,
  id: "mydevstudio-v2-button-expressive",
  imports: [
    'import { Button } from "@shared/ui/button";',
    ...(fallbackIcon ? ['import { Plus } from "lucide-react";'] : []),
  ],
  metadata: { nestable: true },
};
