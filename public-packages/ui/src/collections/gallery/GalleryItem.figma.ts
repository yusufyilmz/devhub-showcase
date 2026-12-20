// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=355-13242
// source=public-packages/ui/src/collections/gallery/GalleryItem.tsx
// component=GalleryItem

import figma from "figma";

import { galleryItemTemplate } from "./GalleryItem.figma.helpers";

export default {
  id: galleryItemTemplate.id,
  ...galleryItemTemplate.render(figma.selectedInstance),
};
