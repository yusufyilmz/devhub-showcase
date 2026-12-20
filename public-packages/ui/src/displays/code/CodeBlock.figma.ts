// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=947-18426
// source=public-packages/ui/src/displays/code/CodeBlock.tsx
// component=CodeBlock

import figma from "figma";

const source = figma.selectedInstance.getString("Code");

export default {
  example: figma.code`<CodeBlock>{${JSON.stringify(source)}}</CodeBlock>`,
  id: "mydevstudio-v2-code-block",
  imports: ['import { CodeBlock } from "@mydevstudio/ui/code-block";'],
};
