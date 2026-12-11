// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1336-6114
// source=packages/ui-v2/src/editors/customizer-field/CustomizerField.tsx
// component=CustomizerField

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const preference = instance.getEnum("Preference", { Inherited: "inherited", Selected: "selected" });
const select = instance.findInstance("Select");
const control =
  select.type === "INSTANCE" && select.hasCodeConnect()
    ? select.executeTemplate().example
    : figma.code`{control}`;

export default {
  example: figma.code`<CustomizerField${renderProp("label", instance.getString("Label"))}${renderProp("preference", preference)} controlId={controlId}>${control}</CustomizerField>`,
  id: "mydevstudio-v2-customizer-field",
  imports: ['import { CustomizerField } from "@shared/ui-v2/customizer-field";'],
};
