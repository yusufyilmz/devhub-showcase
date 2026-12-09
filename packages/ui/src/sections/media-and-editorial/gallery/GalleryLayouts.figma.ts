// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=1022-6888
// source=packages/ui/src/sections/media-and-editorial/gallery/GalleryGridSection.tsx
// component=GalleryGridSection

import figma from "figma";

const instance = figma.selectedInstance;
const editorialLayout = instance.getEnum("Layout", {
  "Collection showcase": "collection-showcase",
  "Photography mosaic": "photography-mosaic",
});
// Viewport is represented by the section's responsive layout.
const collection = editorialLayout === "collection-showcase";
const heading = instance.findInstance(
  collection ? "SectionHeading · collection" : "SectionHeading · photo essay",
);
const readText = (name: string) => {
  const layer = instance.findText(name);
  return layer.type === "TEXT" ? layer.textContent : name;
};
const fixtures = collection
  ? [
      ["services-project", readText("Ember chair"), readText("Wool, steel")],
      ["shop-lamp", readText("Dome lamp"), readText("Enamel")],
      ["form-study", readText("Moon study"), readText("Brass, glass")],
      ["shop-vase", readText("Wave vessel"), readText("Glazed clay")],
      ["orbit-brand", readText("Orbit tray"), readText("Lacquer")],
      ["shop-mug", readText("Studio cup"), readText("Stoneware")],
    ]
  : [
      ["blog-cover", "Dunes"],
      ["atlas-interface", "Portrait"],
      ["orbit-brand", "Coast"],
      ["form-study", "Forest"],
      ["signal-cover", "City after dusk"],
    ];
const props = {
  editorialLayout,
  eyebrow: heading.type === "INSTANCE" ? heading.getString("eyebrow") : undefined,
  section: {
    id: `gallery-layouts-${instance.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`,
    items: fixtures.map(([art, title, value], index) => ({
      body: "",
      id: `${editorialLayout}-${index + 1}`,
      imageUrl: `/examples/${art}.svg`,
      title,
      url: "",
      value,
    })),
    options: {
      description: heading.type === "INSTANCE" ? heading.getString("description") : undefined,
    },
    sectionType: "gallery-grid",
    title: heading.type === "INSTANCE" ? heading.getString("title") : "Gallery",
    visible: true,
  },
};

export default {
  example: figma.code`<GalleryGrid {...${JSON.stringify(props, null, 2)}} />`,
  id: "mydevstudio-gallery-grid-layouts",
  imports: ['import { GalleryGrid } from "@shared/ui/sections/media-and-editorial";'],
  metadata: { nestable: true },
};
