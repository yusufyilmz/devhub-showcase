// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=209-2428
// source=packages/ui/src/forms/select/select.tsx
// component=Select

import figma from "figma";

const instance = figma.selectedInstance;
const size = instance.getEnum("size", { default: undefined, sm: "sm" });
const value = instance.getString("Value");
const selected = instance.getEnum("state", {
  closed: "design-value",
  disabled: "design-value",
  invalid: "design-value",
  open: "design-value",
  placeholder: undefined,
  selected: "design-value",
});
const open = instance.getEnum("state", { open: true });
const disabled = instance.getEnum("state", { disabled: true });
const invalid = instance.getEnum("state", { invalid: true });
const { renderProp, renderReactChildren } = figma.helpers.react;

export default {
  example: figma.code`<Select${renderProp("defaultOpen", open)}${renderProp("defaultValue", selected)}${renderProp("disabled", disabled)}>
  <SelectTrigger aria-label="Select an option"${renderProp("aria-invalid", invalid)}${renderProp("size", size)}>
    <SelectValue${renderProp("placeholder", selected ? undefined : value)} />
  </SelectTrigger>
  <SelectContent position="popper">
    <SelectItem value="design-value">${renderReactChildren(selected ? value : "Option 1")}</SelectItem>
    <SelectItem value="option-2">Option 2</SelectItem>
  </SelectContent>
</Select>`,
  id: "mydevstudio-select",
  imports: [
    'import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@shared/ui/select";',
  ],
};
