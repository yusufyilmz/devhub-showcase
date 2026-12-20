import figma from "figma";

export const galleryItemTemplate = {
  id: "mydevstudio-v2-gallery-item",
  render(instance: figma.InstanceHandle) {
    const { renderProp } = figma.helpers.react;
    const size = instance.getEnum("Size", {
      Feature: "feature",
      Phone: "phone",
      Tile: "tile",
      Wide: "wide",
    });

    return {
      example: figma.code`<GalleryItem${renderProp("size", size)}${renderProp("index", instance.getString("Index"))} title={${JSON.stringify(instance.getString("Title"))}}>{/* media */}</GalleryItem>`,
      imports: ['import { GalleryItem } from "@mydevstudio/ui/gallery";'],
      metadata: { nestable: true },
    };
  },
};
