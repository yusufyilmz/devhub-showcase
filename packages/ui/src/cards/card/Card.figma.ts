// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=117-474
// source=packages/ui/src/cards/card/Card.tsx
// component=Card

import figma from "figma";

const instance = figma.selectedInstance;
const variant = instance.getEnum("variant", {
  default: "default",
  elevated: "elevated",
  ghost: "ghost",
  glass: "glass",
  gradient: "gradient",
  outline: "outline",
  subtle: "subtle",
});
const layout = instance.getEnum("layout", { plain: "plain", stack: "stack" });
const title = JSON.stringify(instance.getString("Title") ?? "");
const description = instance.getBoolean("Show description")
  ? figma.code`
    <CardDescription>{${JSON.stringify(instance.getString("Description") ?? "")}}</CardDescription>`
  : null;
const body = instance.getBoolean("Show body")
  ? figma.code`
  <CardContent>{${JSON.stringify(instance.getString("Body") ?? "")}}</CardContent>`
  : null;

const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<Card${renderProp("variant", variant)}${renderProp("layout", layout)}>
  <CardHeader>
    <CardTitle>{${title}}</CardTitle>${description}
  </CardHeader>${body}
</Card>`,
  id: "mydevstudio-card",
  imports: [
    'import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@shared/ui/cards";',
  ],
};
