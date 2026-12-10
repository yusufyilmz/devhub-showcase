// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=947-18424
// source=packages/ui-v2/src/displays/inline-code/InlineCode.tsx
// component=InlineCode

import figma from "figma";

const text = figma.selectedInstance.getString("Text#947:22");

export default {
  example: figma.code`<InlineCode>{${JSON.stringify(text)}}</InlineCode>`,
  id: "mydevstudio-v2-inline-code",
  imports: ['import { InlineCode } from "@shared/ui-v2/inline-code";'],
};
