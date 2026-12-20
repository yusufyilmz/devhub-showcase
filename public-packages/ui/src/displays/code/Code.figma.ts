// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=947-18381
// source=public-packages/ui/src/displays/code/Code.tsx
// component=Code

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const type = instance.getEnum("Type", {
  default: "default",
  destructive: "destructive",
  info: "info",
  inline: "inline",
  primary: "primary",
  secondary: "secondary",
  success: "success",
  warning: "warning",
});
const size = instance.getEnum("size", { default: "default", lg: "lg", sm: "sm" });
const text = instance.getString("Text");

export default {
  example: figma.code`<Code${renderProp("type", type)}${renderProp("size", size)}>{${JSON.stringify(text)}}</Code>`,
  id: "mydevstudio-v2-code",
  imports: ['import { Code } from "@mydevstudio/ui/code";'],
};
