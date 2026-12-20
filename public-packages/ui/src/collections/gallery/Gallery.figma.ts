// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2572-3295
// source=public-packages/ui/src/collections/gallery/Gallery.tsx
// component=Gallery

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const layout = instance.getEnum("Layout", {
  Carousel: "carousel",
  Grid: "grid",
  Mosaic: "mosaic",
  Stack: "stack",
});

export default {
  example: figma.code`<Gallery${renderProp("layout", layout)}>
  <GalleryItem size="tile" title="Atlas interface">{/* media */}</GalleryItem>
</Gallery>`,
  id: "mydevstudio-v2-gallery",
  imports: [
    'import { Gallery } from "@mydevstudio/ui/gallery";',
    'import { GalleryItem } from "@mydevstudio/ui/gallery";',
  ],
  metadata: { nestable: true },
};
