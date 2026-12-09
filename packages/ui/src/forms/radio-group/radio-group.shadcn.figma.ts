// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=13-1679
// source=packages/ui/src/forms/radio-group/radio-group.tsx
// component=RadioGroup

import figma from "figma";

import { radioOption, radioSelected } from "../../../scripts/code-connect/shadcn/compound-items";
import { instances, join } from "../../../scripts/code-connect/shadcn/layers";

const options = instances(figma.selectedInstance, "radio button");
const selected = options.findIndex(radioSelected);
const props = figma.helpers.react.renderProp(
  "defaultValue",
  selected >= 0 ? `option-${selected + 1}` : undefined,
);
const children = join(options.map((option, index) => radioOption(option, `option-${index + 1}`)));

export default {
  example: figma.code`<RadioGroup aria-label="Density"${props}>${children}</RadioGroup>`,
  id: "shadcn-foundation-radio-group",
  imports: [
    'import { RadioGroup, RadioGroupItem } from "@shared/ui/core/radio-group";',
    'import { Label } from "@shared/ui/core/label";',
  ],
};
