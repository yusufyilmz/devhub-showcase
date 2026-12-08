// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=240-4103
// source=packages/ui/src/forms/label/label.tsx
// component=Label

import figma from "figma";

const instance = figma.selectedInstance;
const label = instance.getString("Label");
const required = instance.getEnum("required", { false: "", true: " *" });

export default {
  example: figma.code`<Label>${label}${required}</Label>`,
  id: "mydevstudio-label",
  imports: ['import { Label } from "@shared/ui/label";'],
};
