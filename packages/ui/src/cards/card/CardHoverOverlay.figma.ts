// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=136-732
// source=packages/ui/src/cards/card/Card.tsx
// component=Card hover overlay

import figma from "figma";

export default {
  example: figma.code`<Card
  hoverOverlay={{
    title: "Title",
    description: "Shown on hover.",
    image: "/image.jpg",
    hoverImage: "/image-hover.jpg",
  }}
/>`,
  id: "mydevstudio-card-hover-overlay",
  imports: ['import { Card } from "@shared/ui/cards";'],
};
