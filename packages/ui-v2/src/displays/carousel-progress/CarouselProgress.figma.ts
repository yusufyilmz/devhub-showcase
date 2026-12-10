// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2690-6612
// source=packages/ui-v2/src/displays/carousel-progress/CarouselProgress.tsx
// component=CarouselProgress

import figma from "figma";

const instance = figma.selectedInstance;
const count = instance.getEnum("Count", { "2": 2, "3": 3, "4": 4, "5": 5 });
const active = instance.getEnum("Active", { "1": 1, "2": 2, "3": 3, "4": 4, "5": 5 });

export default {
  example: figma.code`<CarouselProgress count={${count}} active={${active}} />`,
  id: "mydevstudio-v2-carousel-progress",
  imports: ['import { CarouselProgress } from "@shared/ui-v2/carousel-progress";'],
};
