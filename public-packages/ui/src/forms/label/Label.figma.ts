// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=240-4103
// source=public-packages/ui/src/forms/label/Label.tsx
// component=Label

import figma from "figma";

const instance = figma.selectedInstance;
const label = instance.getString("Label");
const required = instance.getEnum("required", { false: undefined, true: true });
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<Label${renderProp("required", required)}>{${JSON.stringify(label)}}</Label>`,
  id: "mydevstudio-v2-label",
  imports: ['import { Label } from "@mydevstudio/ui/label";'],
};
