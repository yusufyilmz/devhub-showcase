// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=240-4069
// source=public-packages/ui/src/actions/toggle/Toggle.tsx
// component=Toggle

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const presentation = instance.getEnum("presentation", { icon: "icon", label: "label" });
const state = instance.getEnum("state", { disabled: "disabled", off: "off", pressed: "pressed" });
const iconOnly = presentation === "icon";

export default {
  example: figma.code`<Toggle${renderProp("presentation", presentation)}${renderProp("aria-label", iconOnly ? "Bold" : undefined)}${renderProp("defaultPressed", state === "pressed")}${renderProp("disabled", state === "disabled")}>${iconOnly ? figma.code`<Bold aria-hidden="true" />` : instance.getString("Label")}</Toggle>`,
  id: "mydevstudio-v2-toggle-button",
  imports: [
    'import { Toggle } from "@mydevstudio/ui/toggle";',
    ...(iconOnly ? ['import { Bold } from "lucide-react";'] : []),
  ],
  metadata: { nestable: true },
};
