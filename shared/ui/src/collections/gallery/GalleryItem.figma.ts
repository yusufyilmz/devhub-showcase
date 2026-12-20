// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=355-13242
// source=shared/ui/src/collections/gallery/GalleryItem.tsx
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
  example: figma.code`<GalleryItem${renderProp("size", size)}${renderProp("index", instance.getString("Index"))} title={${JSON.stringify(instance.getString("Title"))}}>{/* media */}</GalleryItem>`,
  id: "mydevstudio-v2-gallery-item",
  imports: ['import { GalleryItem } from "@mydevstudio/ui/gallery";'],
  metadata: { nestable: true },
};
