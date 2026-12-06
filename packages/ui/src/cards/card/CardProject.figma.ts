// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=136-682
// source=packages/ui/src/cards/card/Card.tsx
// component=Card project carousel

import figma from "figma";

export default {
  example: figma.code`<Card
  project={{
    title: "Project title",
    description: "Short project summary.",
    images: [{ src: "/project-1.jpg", alt: "Project preview" }],
    projectHref: "/projects/example",
  }}
/>`,
  id: "mydevstudio-card-project",
  imports: ['import { Card } from "@shared/ui/cards";'],
};
