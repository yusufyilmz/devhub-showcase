// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1355-4018
// source=packages/ui-v2/src/displays/carousel/Carousel.tsx
// component=Carousel

import figma from "figma";

const instance = figma.selectedInstance;
const showControls = instance.getBoolean("Show controls#1464:78");
const showPosition = instance.getBoolean("Show slide position#1355:7");

export default {
  example: figma.code`<Carousel aria-label="Featured projects">
  <CarouselContent>
    <CarouselItem>{${JSON.stringify(instance.getString("Project title#1471:22"))}}</CarouselItem>
  </CarouselContent>
  ${showControls ? "<CarouselPrevious /><CarouselNext />" : ""}
  ${showPosition ? "<CarouselStatus />" : ""}
</Carousel>`,
  id: "mydevstudio-v2-carousel",
  imports: [
    'import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, CarouselStatus } from "@shared/ui-v2/carousel";',
  ],
};
