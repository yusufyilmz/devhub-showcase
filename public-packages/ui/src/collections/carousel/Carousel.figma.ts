// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1355-4018
// source=public-packages/ui/src/collections/carousel/Carousel.tsx
// component=Carousel

import figma from "figma";

import { withTemplate } from "../../utils/nested-example.figma.helpers";
import { renderLayers, slotLayers } from "../../utils/slot.figma.helpers";
import { galleryItemTemplate } from "../gallery/GalleryItem.figma.helpers";

const instance = figma.selectedInstance;
const isLoop = instance.getPropertyValue("Format") === "Homepage loop";
const galleryItem = withTemplate(galleryItemTemplate);

function slides() {
  const members = slotLayers(instance, "Items");
  if (members.length) {
    return members.flatMap(
      (layer) =>
        figma.code`<CarouselItem>${renderLayers([layer], galleryItem)}</CarouselItem>`.sections,
    );
  }

  // Older variants expose the track itself, not an Items slot. Only read
  // its direct cards, excluding their decorative surfaces and the controls.
  const cards = instance.findLayers(
    (layer) =>
      layer.type === "INSTANCE" &&
      !!layer.properties.Title &&
      layer.path?.at(-1) === (isLoop ? "Track" : "Preview track"),
    { traverseInstances: isLoop },
  );
  const seen = new Set<string>();
  return cards.flatMap((card) => {
    if (card.type !== "INSTANCE") return [];
    const title = card.getString("Title");
    const detail = card.properties.Description ? card.getString("Description") : "";
    const key = JSON.stringify([title, detail]);
    // The looping prototype repeats its first cards at the end of the track.
    if (isLoop && seen.has(key)) return [];
    seen.add(key);
    return figma.code`<CarouselItem><strong>{${JSON.stringify(title)}}</strong>${detail ? figma.code`<p>{${JSON.stringify(detail)}}</p>` : ""}</CarouselItem>`
      .sections;
  });
}
const items = slides();
const showControls = instance.getBoolean("Show controls");
const showPosition = instance.getBoolean("Show slide position");

export default {
  example: figma.code`<Carousel aria-label="Featured projects"${isLoop ? " opts={{ loop: true }}" : ""}>
  <CarouselContent>
    ${items.length ? items : figma.code`<CarouselItem><strong>{${JSON.stringify(instance.getString("Project title"))}}</strong><p>{${JSON.stringify(instance.getString("Project description"))}}</p></CarouselItem>`}
  </CarouselContent>
  ${showControls ? "<CarouselPrevious /><CarouselNext />" : ""}
  ${showPosition ? "<CarouselStatus />" : ""}
</Carousel>`,
  id: "mydevstudio-v2-carousel",
  imports: [
    'import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, CarouselStatus } from "@mydevstudio/ui/carousel";',
  ],
};
