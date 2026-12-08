// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=209-2332
// source=packages/ui/src/actions/switch/Switch.tsx
// component=Switch

import figma from "figma";

const instance = figma.selectedInstance;
const checked = instance.getEnum("state", { off: false, on: true });
const disabled = instance.getEnum("disabled", { false: undefined, true: true });
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<Switch${renderProp("defaultChecked", checked)}${renderProp("disabled", disabled)} />`,
  id: "mydevstudio-switch",
  imports: ['import { Switch } from "@shared/ui/switch";'],
};
