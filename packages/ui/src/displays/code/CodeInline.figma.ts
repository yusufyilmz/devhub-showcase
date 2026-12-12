// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=947-18424
// source=packages/ui/src/displays/code/Code.tsx
// component=Code

import figma from "figma";

const text = figma.selectedInstance.getString("Text#947:0");

export default {
  example: figma.code`<Code type="inline">{${JSON.stringify(text)}}</Code>`,
  id: "mydevstudio-v2-inline-code",
  imports: ['import { Code } from "@shared/ui/code";'],
};
