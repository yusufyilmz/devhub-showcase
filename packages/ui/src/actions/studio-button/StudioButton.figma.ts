// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=118-1103
// source=packages/ui/src/actions/studio-button/StudioButton.tsx
// component=StudioButton

import figma from "figma";

const instance = figma.selectedInstance;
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
const disabled = instance.getEnum("disabled", { false: false, true: true });
const loading = instance.getEnum("loading", { false: false, true: true });
const size = instance.getEnum("size", { lg: "lg", md: undefined, sm: "sm", xl: "xl" });
const label = instance.getString("Label") ?? "";
const labelCode = label ? figma.code`{${JSON.stringify(label)}}` : null;
const loadingLabel = loading ? instance.getString("Loading label") : undefined;
const startIcon = instance.getBoolean("Show start icon")
  ? instance.getInstanceSwap("startIcon")
  : undefined;
const endIcon = instance.getBoolean("Show end icon")
  ? instance.getInstanceSwap("endIcon")
  : undefined;
const { renderProp } = figma.helpers.react;
const props = figma.code`${renderProp("variant", variant)}${renderProp("size", size)}${renderProp("disabled", disabled)}${renderProp("loading", loading)}${renderProp("loadingLabel", loadingLabel)}`;
const leading = startIcon?.type === "INSTANCE" ? startIcon.executeTemplate().example : undefined;
const trailing = endIcon?.type === "INSTANCE" ? endIcon.executeTemplate().example : undefined;

export default {
  example: figma.code`<StudioButton${props}${renderProp("startIcon", leading)}${renderProp("endIcon", trailing)}>${labelCode}</StudioButton>`,
  id: "mydevstudio-studio-button",
  imports: ['import { StudioButton } from "@shared/ui/studio-button";'],
};
