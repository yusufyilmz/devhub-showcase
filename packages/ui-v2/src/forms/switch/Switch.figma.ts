// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=209-2332
// source=packages/ui-v2/src/forms/switch/Switch.tsx
// component=Switch

import figma from "figma";

const instance = figma.selectedInstance;
const state = instance.getPropertyValue("state");
const disabled = instance.getEnum("disabled", { false: undefined, true: true });
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<Switch aria-label="Public profile"${renderProp("defaultChecked", state === "on" ? true : undefined)}${renderProp("disabled", disabled)} />`,
  id: "mydevstudio-v2-switch",
  imports: ['import { Switch } from "@shared/ui-v2/switch";'],
};
