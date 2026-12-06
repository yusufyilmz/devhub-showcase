// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=136-703
// source=packages/ui/src/cards/card/Card.tsx
// component=Card reveal

import figma from "figma";

export default {
  example: figma.code`<Card
  reveal={{
    title: "Experience title",
    heading: "Experience title",
    brief: "Short summary shown when collapsed.",
  }}
>
  Full details shown when expanded.
</Card>`,
  id: "mydevstudio-card-reveal",
  imports: ['import { Card } from "@shared/ui/cards";'],
};
