// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=240-4043
// source=packages/ui-v2/src/actions/icon-button/IconButton.tsx
// component=IconButton

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const variant = instance.getEnum("Type", {
  default: "default",
  ghost: "ghost",
  outline: "outline",
});

export default {
  example: figma.code`<IconButton${renderProp("aria-label", "Add project")}${renderProp("variant", variant)}><Plus aria-hidden="true" /></IconButton>`,
  id: "mydevstudio-v2-icon-button",
  imports: [
    'import { IconButton } from "@shared/ui-v2/icon-button";',
    'import { Plus } from "lucide-react";',
  ],
  metadata: { nestable: true },
};
