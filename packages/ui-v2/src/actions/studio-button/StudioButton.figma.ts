// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=118-1103
// source=packages/ui-v2/src/actions/studio-button/StudioButton.tsx
// component=StudioButton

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
const size = instance.getEnum("size", { lg: "lg", md: "md", sm: "sm", xl: "xl" });
const disabled = instance.getBoolean("disabled");
const loading = instance.getBoolean("loading");
const swap = (name: string, enabled = true) => {
  const handle = enabled ? instance.getInstanceSwap(name) : undefined;
  return handle?.type === "INSTANCE" ? handle.executeTemplate().example : undefined;
};
const startIcon = swap("startIcon", instance.getBoolean("Show start icon"));
const endIcon = swap("endIcon", instance.getBoolean("Show end icon"));

export default {
  example: figma.code`<StudioButton${renderProp("variant", variant)}${renderProp("size", size)}${renderProp("disabled", disabled)}${renderProp("loading", loading)}${renderProp("loadingLabel", instance.getString("Loading label"))}${startIcon ? figma.code` startIcon={${startIcon}}` : ""}${endIcon ? figma.code` endIcon={${endIcon}}` : ""}>${instance.getString("Label")}</StudioButton>`,
  id: "mydevstudio-v2-studio-button",
  imports: ['import { StudioButton } from "@shared/ui-v2/studio-button";'],
  metadata: { nestable: true },
};
