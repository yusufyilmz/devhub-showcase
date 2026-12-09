// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=135-605
// source=packages/ui/src/cards/card/Card.tsx
// component=Card pattern

import figma from "figma";

const instance = figma.selectedInstance;
const pattern = instance.getEnum("pattern", { dots: "dots", grid: "grid", off: undefined });
const { renderProp } = figma.helpers.react;

export default {
  example: figma.code`<Card${renderProp("pattern", pattern)}>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
</Card>`,
  id: "mydevstudio-card-pattern",
  imports: ['import { Card, CardHeader, CardTitle } from "@shared/ui/cards";'],
};
