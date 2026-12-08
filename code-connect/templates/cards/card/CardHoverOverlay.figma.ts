// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=136-732
// source=packages/ui/src/cards/card/Card.tsx
// component=Card hover overlay

import figma from "figma";

const instance = figma.selectedInstance;
const title = instance.getString("Title") ?? "Morning";
const description =
  instance.getString("Description") ?? "A quiet mountain ridgeline under an open sky.";
const alternate = instance.getEnum("Media", { two: "/image-hover.jpg" });
const hoverImage = alternate
  ? figma.code`
    hoverImage: ${JSON.stringify(alternate)},`
  : null;

export default {
  example: figma.code`<Card
  hoverOverlay={{
    title: ${JSON.stringify(title)},
    description: ${JSON.stringify(description)},
    image: "/image.jpg",${hoverImage}
  }}
/>`,
  id: "mydevstudio-card-hover-overlay",
  imports: ['import { Card } from "@shared/ui/cards";'],
};
