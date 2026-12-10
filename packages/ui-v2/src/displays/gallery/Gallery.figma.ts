// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2572-3295
// source=packages/ui-v2/src/displays/gallery/Gallery.tsx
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
    'import { Gallery } from "@shared/ui-v2/gallery";',
    'import { GalleryItem } from "@shared/ui-v2/gallery";',
  ],
  metadata: { nestable: true },
};
