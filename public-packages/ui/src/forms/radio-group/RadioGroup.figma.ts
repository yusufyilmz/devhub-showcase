// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=232-3922
// source=public-packages/ui/src/forms/radio-group/RadioGroup.tsx
// component=RadioGroup

import figma from "figma";

import { renderLayers, slotLayers } from "../../utils/slot.figma.helpers";

const { renderProp } = figma.helpers.react;
let selected: string | undefined;
const options = renderLayers(slotLayers(figma.selectedInstance, "Options"), (option) => {
  // The original native options predate the separate RadioButton connection.
  if (!option.properties.Label || !option.properties.state) return option.executeTemplate().example;
  const label = option.getString("Label");
  const state = option.getPropertyValue("state");
  const value = label.trim().toLowerCase().replace(/\s+/gu, "-");
  if (state === "checked") selected = value;
  return figma.code`<RadioButton${renderProp("value", value)}${renderProp("label", label)}${renderProp("disabled", state === "disabled" || undefined)} />`
    .sections;
});

export default {
  example: figma.code`<RadioGroup aria-label="Visibility" name="visibility"${renderProp("defaultValue", selected)}>
  ${options}
</RadioGroup>`,
  id: "mydevstudio-v2-radio-group",
  imports: [
    'import { RadioGroup } from "@mydevstudio/ui/radio-group";',
    'import { RadioButton } from "@mydevstudio/ui/radio-button";',
  ],
};
