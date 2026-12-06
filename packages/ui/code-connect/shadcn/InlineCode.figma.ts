// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=21-1344
// source=packages/ui/src/display/inline-code/InlineCode.tsx
// component=InlineCode

import figma from "figma";

import { jsxText, text } from "./layers";

const label = "@radix-ui/react-alert-dialog";

export default {
  example: figma.code`<InlineCode>${jsxText(text(figma.selectedInstance, label, label))}</InlineCode>`,
  id: "shadcn-foundation-inline-code",
  imports: ['import { InlineCode } from "@shared/ui/inline-code";'],
  metadata: { nestable: true },
};
