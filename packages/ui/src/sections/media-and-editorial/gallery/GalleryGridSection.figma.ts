// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=421-5031
// source=packages/ui/src/sections/media-and-editorial/gallery/GalleryGridSection.tsx
// component=GalleryGridSection

import figma from "figma";

const instance = figma.selectedInstance;
const renderer = instance.getEnum("Renderer", {
  Cards: "cards",
  Carousel: "carousel",
  Gallery: "gallery",
  Masonry: "masonry",
});
// These media paths are the matching repository fixtures. The artwork instances have no URL field.
const artwork = [
  {
    body: "A dashboard that makes research easier to navigate.",
    imageUrl: "/examples/atlas-interface.svg",
    title: "Atlas interface",
  },
  {
    body: "A visual identity for a neighborhood arts festival.",
    imageUrl: "/examples/orbit-brand.svg",
    title: "Orbit identity",
  },
  {
    body: "Experiments in shape, rhythm, and balance.",
    imageUrl: "/examples/form-study.svg",
    title: "Form study",
  },
  {
    body: "A poster series about finding patterns in noise.",
    imageUrl: "/examples/signal-cover.svg",
    title: "Signal cover",
  },
];
const captions = new Map(
  instance
    .findLayers(
      (layer) =>
        layer.type === "INSTANCE" && layer.name === "OPUS / REVIEW / Gallery Grid / Artwork",
    )
    .flatMap((layer) =>
      layer.type === "INSTANCE"
        ? [[Number.parseInt(layer.getString("Index"), 10), layer.getString("Title")]]
        : [],
    ),
);
const items = artwork.map((item, index) => ({
  ...item,
  id: `gallery-fixture-${index + 1}`,
  title: captions.get(index + 1) ?? item.title,
  url: "",
}));
const section = {
  id: `custom-gallery-grid-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
  items,
  options: renderer === "gallery" ? { description: instance.getString("Section description") } : {},
  renderer,
  sectionType: "gallery-grid",
  title: instance.getString("Section title"),
  visible: true,
};

export default {
  example: figma.code`<GalleryGrid section={${JSON.stringify(section, null, 2)}} />`,
  id: "mydevstudio-gallery-grid-section",
  imports: ['import { GalleryGrid } from "@shared/ui/sections/media-and-editorial";'],
  metadata: { nestable: true },
};
