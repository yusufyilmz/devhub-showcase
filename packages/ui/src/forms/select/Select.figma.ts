// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=209-2428
// source=packages/ui/src/forms/select/select.tsx
// component=Select

import figma from "figma";

const instance = figma.selectedInstance;
const size = instance.getEnum("size", { default: "default", sm: "sm" });
const open = instance.getEnum("state", { open: true, placeholder: undefined, selected: undefined });
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<Select${renderProp("open", open)}><SelectTrigger${renderProp("size", size)}><SelectValue placeholder="Select an option" /></SelectTrigger><SelectContent><SelectItem value="option-1">Option 1</SelectItem></SelectContent></Select>`,
  id: "mydevstudio-select",
  imports: [
    'import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@shared/ui/select";',
  ],
};
