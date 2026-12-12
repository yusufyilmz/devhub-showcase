// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=232-3922
// source=packages/ui/src/forms/radio-group/RadioGroup.tsx
// component=RadioGroup

import figma from "figma";

const options = figma.selectedInstance.getSlot("Options#232:28");

export default {
  example: figma.code`<RadioGroup aria-label="Visibility" name="visibility" defaultValue="public">
  ${options}
</RadioGroup>`,
  id: "mydevstudio-v2-radio-group",
  imports: ['import { RadioGroup } from "@shared/ui/radio-group";'],
};
