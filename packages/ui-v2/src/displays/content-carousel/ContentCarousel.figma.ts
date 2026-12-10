// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2542-1481
// source=packages/ui-v2/src/displays/content-carousel/ContentCarousel.tsx
// component=ContentCarousel

import figma from "figma";

const instance = figma.selectedInstance;
const showControls = instance.getBoolean("Show controls#2542:25");

export default {
  example: figma.code`<ContentCarousel
  label="Selected work"
  items={[
    { id: "atlas", title: "Atlas interface", content: null },
    { id: "editorial", title: "Editorial direction", content: null },
    { id: "shared", title: "A shared design language", content: null },
    { id: "quiet", title: "A quieter workspace", content: null },
  ]}${showControls ? "" : "\n  showControls={false}"}
/>`,
  id: "mydevstudio-v2-content-carousel",
  imports: ['import { ContentCarousel } from "@shared/ui-v2/content-carousel";'],
};
