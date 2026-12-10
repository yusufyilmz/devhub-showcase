// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=209-2428
// source=packages/ui-v2/src/forms/select/Select.tsx
// component=Select

import figma from "figma";

const instance = figma.selectedInstance;
const size = instance.getEnum("size", { default: undefined, sm: "sm" });
const state = instance.getPropertyValue("state");
const placeholder = instance.getString("Value#1688:0");
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<Select${renderProp("disabled", state === "disabled" ? true : undefined)}>
  <SelectTrigger aria-label="Display density"${renderProp("size", size)}${renderProp("invalid", state === "invalid" ? true : undefined)}>
    <SelectValue placeholder="${placeholder}" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="comfortable">Comfortable</SelectItem>
    <SelectItem value="compact">Compact</SelectItem>
  </SelectContent>
</Select>`,
  id: "mydevstudio-v2-select",
  imports: [
    'import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@shared/ui-v2/select";',
  ],
};
