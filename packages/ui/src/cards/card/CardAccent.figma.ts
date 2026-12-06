// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=135-597
// source=packages/ui/src/cards/card/Card.tsx
// component=Card accent

import figma from "figma";

const instance = figma.selectedInstance;
const position = instance.getEnum("position", {
  bottom: "bottom",
  left: "left",
  off: "off",
  right: "right",
  top: "top",
});

export default {
  example:
    position === "off"
      ? figma.code`<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
</Card>`
      : figma.code`<Card accent={{ position: "${position}" }}>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
</Card>`,
  id: "mydevstudio-card-accent",
  imports: ['import { Card, CardHeader, CardTitle } from "@shared/ui/cards";'],
};
