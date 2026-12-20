// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=947-18430
// source=public-packages/ui/src/typography/typography/Typography.tsx
// component=Typography

import figma from "figma";

const instance = figma.selectedInstance;
const variant = instance.getPropertyValue("Type");
const text = instance.getString("Text");
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<Typography${renderProp("variant", typeof variant === "string" ? variant : undefined)}>{${JSON.stringify(text)}}</Typography>`,
  id: "mydevstudio-typography",
  imports: ['import { Typography } from "@mydevstudio/ui/typography";'],
};
