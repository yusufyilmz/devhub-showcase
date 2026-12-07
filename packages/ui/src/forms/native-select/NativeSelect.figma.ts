// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=240-4120
// source=packages/ui/src/forms/native-select/native-select.tsx
// component=NativeSelect

import figma from "figma";

const instance = figma.selectedInstance;
const invalid = instance.getEnum("state", {
  default: undefined,
  disabled: undefined,
  invalid: true,
});
const disabled = instance.getEnum("state", {
  default: undefined,
  disabled: true,
  invalid: undefined,
});
const value = instance.getString("Value");
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<NativeSelect${renderProp("aria-invalid", invalid)}${renderProp("disabled", disabled)}><NativeSelectOption value="">${value}</NativeSelectOption></NativeSelect>`,
  id: "mydevstudio-native-select",
  imports: ['import { NativeSelect, NativeSelectOption } from "@shared/ui/native-select";'],
};
