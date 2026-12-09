// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=135-587
// source=packages/ui/src/cards/card/Card.tsx
// component=Card appearance

import figma from "figma";

const instance = figma.selectedInstance;
const appearance = instance.getEnum("appearance", {
  default: "default",
  header: "header",
  muted: "muted",
  none: "none",
  subtle: "subtle",
});
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<Card${renderProp("appearance", appearance)}>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
</Card>`,
  id: "mydevstudio-card-appearance",
  imports: ['import { Card, CardHeader, CardTitle } from "@shared/ui/cards";'],
};
