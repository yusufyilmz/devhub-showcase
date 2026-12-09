// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=355-13242
// source=packages/ui/src/sections/media-and-editorial/gallery/GalleryArtwork.tsx
// component=GalleryArtwork

import figma from "figma";

const instance = figma.selectedInstance;
const props = {
  index: instance.getString("Index"),
  size: instance.getEnum("Size", {
    Feature: "feature",
    Phone: "phone",
    Tile: "tile",
    Wide: "wide",
  }),
  state: instance.getEnum("State", { Default: "default", Focus: "focus", Hover: "hover" }),
  title: instance.getString("Title"),
};

export default {
  example: figma.code`<GalleryArtwork {...${JSON.stringify(props)}} />`,
  id: "mydevstudio-gallery-grid-artwork",
  imports: ['import { GalleryArtwork } from "@shared/ui/sections/media-and-editorial";'],
  metadata: { nestable: true },
};
