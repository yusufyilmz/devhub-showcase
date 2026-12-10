// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=240-4056
// source=packages/ui-v2/src/actions/toggle/Toggle.tsx
// component=Toggle

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const state = instance.getEnum("state", { disabled: "disabled", off: "off", pressed: "pressed" });

export default {
  example: figma.code`<Toggle${renderProp("aria-label", "Bold")}${renderProp("defaultPressed", state === "pressed")}${renderProp("disabled", state === "disabled")}>B</Toggle>`,
  id: "mydevstudio-v2-toggle",
  imports: ['import { Toggle } from "@shared/ui-v2/toggle";'],
  metadata: { nestable: true },
};
