// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=232-3922
// source=packages/ui/src/forms/radio-group/radio-group.tsx
// component=RadioGroup

import figma from "figma";

const instance = figma.selectedInstance;
const options = instance.getSlot("Options");
const selected = instance.findConnectedInstances(
  (option) =>
    option.codeConnectId() === "mydevstudio-radio-group-item" &&
    option.getPropertyValue("state") === "checked",
)[0];
const value = selected?.executeTemplate().metadata.props?.value;
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<RadioGroup${renderProp("defaultValue", value)}>${options}</RadioGroup>`,
  id: "mydevstudio-radio-group",
  imports: ['import { RadioGroup } from "@shared/ui/radio-group";'],
};
