// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=21-1142
// source=packages/ui/src/forms/label/label.tsx
// component=Label

import figma from "figma";

import { jsxText, text } from "../../../scripts/code-connect/shadcn/layers";

const label = "Accept terms and condition";

export default {
  example: figma.code`<Label>${jsxText(text(figma.selectedInstance, label, label))}</Label>`,
  id: "shadcn-foundation-label",
  imports: ['import { Label } from "@shared/ui/core/label";'],
  metadata: { nestable: true },
};
