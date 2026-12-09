// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=13-1660
// source=packages/ui/src/forms/radio-group/radio-group.tsx
// component=RadioGroupItem

import figma from "figma";

import { radioOption, radioSelected } from "../../../scripts/code-connect/shadcn/compound-items";

const layer = figma.selectedInstance;
const props = figma.helpers.react.renderProp(
  "defaultValue",
  radioSelected(layer) ? "option" : undefined,
);

export default {
  example: figma.code`<RadioGroup aria-label="Options"${props}>${radioOption(layer, "option")}</RadioGroup>`,
  id: "shadcn-foundation-radio-group-item",
  imports: [
    'import { RadioGroup, RadioGroupItem } from "@shared/ui/core/radio-group";',
    'import { Label } from "@shared/ui/core/label";',
  ],
};
