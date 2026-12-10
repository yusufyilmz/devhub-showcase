// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=355-13242
// source=packages/ui-v2/src/displays/gallery/GalleryItem.tsx
// component=GalleryItem

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const size = instance.getEnum("Size", {
  Feature: "feature",
  Phone: "phone",
  Tile: "tile",
  Wide: "wide",
});

export default {
  example: figma.code`<GalleryItem${renderProp("size", size)}${renderProp("index", instance.getString("Index#355:13"))} title={${JSON.stringify(instance.getString("Title#355:0"))}}>{/* media */}</GalleryItem>`,
  id: "mydevstudio-v2-gallery-item",
  imports: ['import { GalleryItem } from "@shared/ui-v2/gallery";'],
  metadata: { nestable: true },
};
