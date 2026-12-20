// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=947-18473
// source=public-packages/ui/src/typography/eyebrow/Eyebrow.tsx
// component=Eyebrow

import figma from "figma";

const text = figma.selectedInstance.getString("Text");

export default {
  example: figma.code`<Eyebrow>{${JSON.stringify(text)}}</Eyebrow>`,
  id: "mydevstudio-eyebrow",
  imports: ['import { Eyebrow } from "@mydevstudio/ui/eyebrow";'],
};
