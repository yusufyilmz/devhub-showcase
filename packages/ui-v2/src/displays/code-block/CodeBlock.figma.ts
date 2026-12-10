// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=947-18426
// source=packages/ui-v2/src/displays/code-block/CodeBlock.tsx
// component=CodeBlock

import figma from "figma";

const source = figma.selectedInstance.getString("Code#947:23");

export default {
  example: figma.code`<CodeBlock>{${JSON.stringify(source)}}</CodeBlock>`,
  id: "mydevstudio-v2-code-block",
  imports: ['import { CodeBlock } from "@shared/ui-v2/code-block";'],
};
