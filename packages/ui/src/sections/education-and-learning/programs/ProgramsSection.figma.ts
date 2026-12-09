// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=2013-1385
// source=packages/ui/src/sections/education-and-learning/programs/ProgramsSection.tsx
// component=Programs

import figma from "figma";

const instance = figma.selectedInstance;
const heading = instance.findInstance("Section heading");
const title = heading.type === "INSTANCE" ? heading.getString("title") : "";
const layout = instance.getEnum("Layout", {
  "Featured program": "featured-program",
  "Illustrated grid": "illustrated-grid",
});
const artworks = instance.findLayers(
  (layer) => layer.type === "INSTANCE" && layer.name.startsWith("Illustration · "),
);
const cards = instance.findLayers(
  (layer) => layer.type === "INSTANCE" && layer.name === "Program details",
);
const programs = cards.flatMap((card, index) => {
  if (card.type !== "INSTANCE") return [];
  const art = artworks[index];
  return [
    {
      description: card.getBoolean("Show description") ? card.getString("Description") : undefined,
      id: card.id,
      illustration:
        art?.type === "INSTANCE"
          ? art.getEnum("Illustration", {
              "Field window": "field-window",
              "Grove vase": "grove-vase",
              "Home house": "home-house",
            })
          : undefined,
      title: card.getString("Title"),
    },
  ];
});

export default {
  example: figma.code`<Programs title={${JSON.stringify(title)}} layout="${layout}" programs={${JSON.stringify(programs, null, 2)}} />`,
  id: "mydevstudio-sections-programs",
  imports: ['import { Programs } from "@shared/ui/sections/education-and-learning";'],
  metadata: { nestable: true },
};
